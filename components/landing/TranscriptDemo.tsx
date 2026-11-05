'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '../Icons';
import { ALL_WORDS, BLOCKS, END, FIRST, FORMATS, clock, type Format } from '@/lib/sample';

const TABS: { fmt: Format; label: string; pro?: boolean }[] = [
  { fmt: 'txt', label: 'TXT' },
  { fmt: 'md', label: 'Markdown' },
  { fmt: 'srt', label: 'SRT', pro: true },
  { fmt: 'vtt', label: 'VTT', pro: true },
];

export default function TranscriptDemo() {
  const [now, setNow] = useState(FIRST);
  const [playing, setPlaying] = useState(false);
  const [fmt, setFmt] = useState<Format>('txt');
  const position = useRef(FIRST);
  const last = useRef(0);
  const bar = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    last.current = performance.now();
    const tick = (t: number) => {
      position.current += t - last.current;
      last.current = t;
      if (position.current >= END) {
        position.current = END;
        setNow(END);
        setPlaying(false);
        return;
      }
      setNow(position.current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  // Set through the DOM because the page's CSP doesn't allow style attributes in the HTML.
  useEffect(() => {
    if (bar.current) bar.current.style.transform = `scaleX(${(now - FIRST) / (END - FIRST)})`;
  }, [now]);

  const seek = (ms: number) => {
    position.current = ms;
    last.current = performance.now();
    setNow(ms);
  };
  const toggle = () => {
    if (!playing && position.current >= END) seek(FIRST);
    setPlaying(!playing);
  };
  const current = ALL_WORDS.find((w) => now >= w.start && now < w.end);

  return (
    <div className="demo-grid" data-r>
      <div className="shell">
        <div className="core editor">
          <div className="editor-blocks">
            {BLOCKS.map((block) => (
              <div className="block" key={block.start}>
                <span className="stamp">{clock(block.start)}</span>
                <p>
                  {block.words.map((w, i) => (
                    <span key={w.start}>
                      <button
                        type="button"
                        className={w === current ? 'w now' : 'w'}
                        aria-label={`${w.text}, ${clock(w.start)}`}
                        onClick={() => seek(w.start)}
                      >
                        {w.text}
                      </button>
                      {i < block.words.length - 1 ? ' ' : ''}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
          <div className="player">
            <button className="play" type="button" aria-label={playing ? 'Pause sample' : 'Play sample'} onClick={toggle}>
              <Icon name={playing ? 'pause' : 'play'} />
            </button>
            <div className="player-bar" aria-hidden="true"><i ref={bar} /></div>
            <span className="mono">{clock(now)}</span>
          </div>
        </div>
      </div>
      <div className="export">
        <h3>Export the same text four ways.</h3>
        <div className="tabs" role="tablist" aria-label="Export format">
          {TABS.map((tab, i) => (
            <button
              key={tab.fmt}
              ref={(el) => { tabRefs.current[i] = el; }}
              role="tab"
              type="button"
              aria-selected={fmt === tab.fmt}
              tabIndex={fmt === tab.fmt ? 0 : -1}
              onClick={() => setFmt(tab.fmt)}
              onKeyDown={(e) => {
                const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
                if (!d) return;
                const next = (i + d + TABS.length) % TABS.length;
                tabRefs.current[next]?.focus();
                setFmt(TABS[next].fmt);
              }}
            >
              {tab.label} {tab.pro && <small>Pro</small>}
            </button>
          ))}
        </div>
        <pre className="file" role="tabpanel" tabIndex={0}>{FORMATS[fmt]()}</pre>
      </div>
    </div>
  );
}
