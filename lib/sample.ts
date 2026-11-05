/* Word-tap demo. Sample text from the brand guide; timings are illustrative and there is no audio. */
export const TITLE = 'Interview with Dr. Okafor';

const RAW = [
  { start: 4000, text: 'Thanks for meeting me. Before we start, this recording stays on my phone.' },
  { start: 11000, text: 'That helps. Most of what I can share is about patient intake.' },
  { start: 16500, text: 'Good. We can stop whenever you like.' },
];

export const END = 20000;
export const FIRST = RAW[0].start;

export type Word = { text: string; start: number; end: number };
export type Block = { start: number; end: number; text: string; words: Word[] };

export const BLOCKS: Block[] = RAW.map((block, b) => {
  const next = b + 1 < RAW.length ? RAW[b + 1].start : END;
  const parts = block.text.split(' ');
  const total = parts.reduce((n, p) => n + p.length + 1, 0);
  const usable = next - block.start - 300;
  let at = block.start;
  const words = parts.map((text) => {
    const dur = (usable * (text.length + 1)) / total;
    const word = { text, start: at, end: at + dur };
    at += dur;
    return word;
  });
  return { start: block.start, end: next - 300, text: block.text, words };
});

export const ALL_WORDS = BLOCKS.flatMap((b) => b.words);

const two = (n: number) => (n < 10 ? '0' : '') + n;

export function clock(ms: number) {
  const s = Math.floor(ms / 1000);
  return `${two(Math.floor(s / 3600))}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
}

function stamp(ms: number, sep: string) {
  return clock(ms) + sep + ('00' + (ms % 1000)).slice(-3);
}

function wrap(text: string) {
  const lines: string[] = [];
  let line = '';
  for (const w of text.split(' ')) {
    if (line && `${line} ${w}`.length > 42) {
      lines.push(line);
      line = w;
    } else {
      line = line ? `${line} ${w}` : w;
    }
  }
  if (line) lines.push(line);
  return lines.join('\n');
}

/* Export preview, same shapes as lib/library/exporters.dart in the app. */
export const FORMATS = {
  txt: () => BLOCKS.map((b) => b.text).join('\n\n'),
  md: () => `# ${TITLE}\n\n` + BLOCKS.map((b) => `**[${clock(b.start)}]** ${b.text}`).join('\n\n'),
  srt: () =>
    BLOCKS.map((b, i) => `${i + 1}\n${stamp(b.start, ',')} --> ${stamp(b.end, ',')}\n${wrap(b.text)}`).join('\n\n'),
  vtt: () =>
    'WEBVTT\n\n' + BLOCKS.map((b) => `${stamp(b.start, '.')} --> ${stamp(b.end, '.')}\n${wrap(b.text)}`).join('\n\n'),
};
export type Format = keyof typeof FORMATS;
