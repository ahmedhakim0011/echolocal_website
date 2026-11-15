import Link from 'next/link';
import type { ReactNode } from 'react';

/** Renders page copy with [text](/path) links and **bold**, so content can stay as plain strings
    (which also feed the JSON-LD) while still linking pages together. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[3]) out.push(<strong key={i++}>{m[3]}</strong>);
    else if (m[2].startsWith('/')) out.push(<Link key={i++} href={m[2]}>{m[1]}</Link>);
    else out.push(<a key={i++} href={m[2]} rel="noreferrer">{m[1]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** The same text without markup, for meta tags and structured data. */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');
