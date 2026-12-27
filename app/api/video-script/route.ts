import { NextRequest, NextResponse } from 'next/server';
import { localHumanizeText } from '@/lib/local-humanizer';
import { detectAI } from '@/lib/detector';
import { countWords } from '@/lib/text-utils';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    const text = typeof body?.text === 'string' ? body.text.trim() : '';

    if (!text) {
      return NextResponse.json(
        { success: false, error: 'Missing required field: text' },
        { status: 400 }
      );
    }

    if (text.length > 32000) {
      return NextResponse.json(
        { success: false, error: 'Text exceeds 32,000 character limit' },
        { status: 413 }
      );
    }

    const before = detectAI(text);
    const humanized = localHumanizeText(text, { style: 'video-script' });
    const after = detectAI(humanized);
    const wordsOut = countWords(humanized);
    const isChinese = /[\u4e00-\u9fff]/.test(humanized);
    const voiceoverSeconds = isChinese
      ? Math.max(3, Math.round((humanized.replace(/\s+/g, '').length / 220) * 60))
      : Math.max(3, Math.round((wordsOut / 150) * 60));

    return NextResponse.json({
      success: true,
      original: text,
      humanized,
      scoreBefore: before.score,
      scoreAfter: after.score,
      scoreDelta: after.score - before.score,
      wordCount: { input: countWords(text), output: wordsOut },
      voiceoverSeconds,
      style: 'video-script',
      engine: 'humanvoice-video-script',
    });
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        error: err instanceof Error ? err.message : 'Failed to humanize video script',
      },
      { status: 500 }
    );
  }
}
