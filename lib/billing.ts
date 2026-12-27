export type PlanTier = 'free' | 'credits' | 'pro';

export interface BillingState {
  plan: PlanTier;
  dailyUsedWords: number;
  dailyDate: string; // YYYY-MM-DD
  creditsRemaining: number;
}

export const FREE_DAILY_WORD_LIMIT = 1500;
export const CREDITS_PACK_WORDS = 100000;

const STORAGE_KEY = 'humanvoice_billing_v1';

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getCheckoutUrls() {
  return {
    proUrl: process.env.NEXT_PUBLIC_CHECKOUT_PRO_URL?.trim() || '',
    creditsUrl: process.env.NEXT_PUBLIC_CHECKOUT_CREDITS_URL?.trim() || '',
  };
}

export function getBillingState(): BillingState {
  const today = todayKey();
  const fallback: BillingState = {
    plan: 'free',
    dailyUsedWords: 0,
    dailyDate: today,
    creditsRemaining: 0,
  };
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<BillingState>;
    const isSameDay = parsed.dailyDate === today;
    return {
      plan: parsed.plan === 'pro' || parsed.plan === 'credits' ? parsed.plan : 'free',
      dailyUsedWords: isSameDay && typeof parsed.dailyUsedWords === 'number' ? parsed.dailyUsedWords : 0,
      dailyDate: today,
      creditsRemaining: typeof parsed.creditsRemaining === 'number' ? Math.max(0, parsed.creditsRemaining) : 0,
    };
  } catch {
    return fallback;
  }
}

function saveBillingState(state: BillingState): BillingState {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new CustomEvent('humanvoice-billing-updated', { detail: state }));
    } catch {
      // ignore
    }
  }
  return state;
}

export function getRemainingWords(state: BillingState): number {
  if (state.plan === 'pro') return Infinity;
  const freeLeft = Math.max(0, FREE_DAILY_WORD_LIMIT - state.dailyUsedWords);
  return freeLeft + state.creditsRemaining;
}

export function canConsumeWords(words: number, state: BillingState = getBillingState()): boolean {
  if (state.plan === 'pro') return true;
  return getRemainingWords(state) >= Math.max(1, words);
}

export function recordWordUsage(words: number): BillingState {
  const state = getBillingState();
  if (state.plan === 'pro') return state;
  const count = Math.max(0, Math.round(words));
  const freeLeft = Math.max(0, FREE_DAILY_WORD_LIMIT - state.dailyUsedWords);
  if (count <= freeLeft) {
    return saveBillingState({
      ...state,
      dailyUsedWords: state.dailyUsedWords + count,
    });
  }
  const overflow = count - freeLeft;
  return saveBillingState({
    ...state,
    dailyUsedWords: FREE_DAILY_WORD_LIMIT,
    creditsRemaining: Math.max(0, state.creditsRemaining - overflow),
  });
}

export function activatePlan(plan: PlanTier): BillingState {
  const state = getBillingState();
  if (plan === 'pro') {
    return saveBillingState({ ...state, plan: 'pro' });
  }
  if (plan === 'credits') {
    return saveBillingState({
      ...state,
      plan: state.plan === 'pro' ? 'pro' : 'credits',
      creditsRemaining: state.creditsRemaining + CREDITS_PACK_WORDS,
    });
  }
  return saveBillingState({
    plan: 'free',
    dailyUsedWords: 0,
    dailyDate: todayKey(),
    creditsRemaining: 0,
  });
}
