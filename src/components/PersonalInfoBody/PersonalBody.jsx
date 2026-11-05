import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './PersonalBody.module.css';
import profileImg from '../../assets/my-photo.png';
import CodeIcon from '@mui/icons-material/Code';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import StarIcon from '@mui/icons-material/Star';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import TerminalTwoToneIcon from '@mui/icons-material/TerminalTwoTone';
import ArrowBackIosTwoToneIcon from '@mui/icons-material/ArrowBackIosTwoTone';
import ArrowForwardIosTwoToneIcon from '@mui/icons-material/ArrowForwardIosTwoTone';
import DataObjectTwoToneIcon from '@mui/icons-material/DataObjectTwoTone';
import RunningWithErrorsTwoToneIcon from '@mui/icons-material/RunningWithErrorsTwoTone';
import FormatPaintIcon from '@mui/icons-material/FormatPaint';
import CropRotateTwoToneIcon from '@mui/icons-material/CropRotateTwoTone';
import StorageIcon from '@mui/icons-material/Storage';
import FlutterDashTwoToneIcon from '@mui/icons-material/FlutterDashTwoTone';

/* ───────────────────────── DATA ───────────────────────── */

const clients = [
  { name: 'Sara Ahmed', role: 'Startup Founder', avatar: 'SA', color: '#f8c61a', stars: 5,
    comment: 'Abdul delivered our web app ahead of schedule. Clean code, great communication, and the UI looked exactly like the design. Highly recommend!' },
  { name: 'Yonas Tesfaye', role: 'E-commerce Owner', avatar: 'YT', color: '#7cc4ff', stars: 5,
    comment: 'He built our entire online store from scratch. Fast, responsive, and very professional. Our sales increased after the redesign.' },
  { name: 'Liya Bekele', role: 'NGO Project Manager', avatar: 'LB', color: '#fdba74', stars: 5,
    comment: 'We needed a donation platform urgently. Abdul handled everything — backend, frontend, and deployment. Exceptional work under pressure.' },
  { name: 'Dawit Haile', role: 'Tech Blogger', avatar: 'DH', color: '#a7f3d0', stars: 5,
    comment: 'Redesigned my blog and it now loads 3x faster. The attention to detail in the typography and layout was impressive. Will work with him again.' },
  { name: 'Meron Girma', role: 'Restaurant Owner', avatar: 'MG', color: '#c4d4e6', stars: 5,
    comment: 'Our restaurant website now gets more reservations online. Abdul made it mobile-friendly and easy to update. Great experience overall.' },
];

// Shelf order = publication year (drives the ruler at the bottom).
const books = [
  {
    id: 'think', title: 'Think and Grow Rich', author: 'Napoleon Hill', year: 1937,
    genre: 'Mindset', tag: 'Business Mind', bg: '#4a4210', accent: '#f8c61a',
    synopsis: 'A classic study of the habits behind lasting success. Its core claim: a burning, specific desire plus a clear plan and stubborn persistence beats talent alone.',
    ideas: ['Turn a vague wish into a specific, written goal.', 'Persistence is a skill you practise, not a mood.', 'Learn from a small circle of people who push you.'],
    note: 'The book that made me write my goals down — and look at them every day.',
  },
  {
    id: 'richdad', title: 'Rich Dad Poor Dad', author: 'Robert Kiyosaki', year: 1997,
    genre: 'Finance', tag: 'Money Mindset', bg: '#7f1d1d', accent: '#fb923c',
    synopsis: 'Two father figures, two very different attitudes to money. A simple, opinionated introduction to financial literacy and to owning assets instead of chasing paychecks.',
    ideas: ['Know the difference between an asset and a liability.', 'Financial education matters as much as a degree.', 'Work to learn, not only to earn.'],
    note: 'It changed how I think about building things that keep paying me back.',
  },
  {
    id: 'pragmatic', title: 'The Pragmatic Programmer', author: 'Hunt & Thomas', year: 1999,
    genre: 'Craft', tag: 'Favorite', bg: '#14452f', accent: '#34d399',
    synopsis: 'Practical, bite-sized advice on being a programmer who cares about the craft: automate the boring parts, keep code flexible, and never stop learning.',
    ideas: ['Don’t repeat yourself — one source of truth.', 'Build a tracer bullet, then refine.', 'Treat your knowledge like a portfolio and invest weekly.'],
    note: 'My go-to reminder that good engineering is mostly good habits.',
  },
  {
    id: 'clean', title: 'Clean Code', author: 'Robert C. Martin', year: 2008,
    genre: 'Software', tag: 'Must Read', bg: '#16345c', accent: '#7cc4ff',
    synopsis: 'A hands-on guide to writing code other people can read. Names, functions, tests and refactoring, with plenty of before-and-after examples.',
    ideas: ['Names should reveal intent.', 'Small functions that do one thing.', 'Leave the code cleaner than you found it.'],
    note: 'Every component I write now gets one more pass because of this book.',
  },
  {
    id: 'ydkjs', title: 'You Don’t Know JS', author: 'Kyle Simpson', year: 2014,
    genre: 'JavaScript', tag: 'Technical', bg: '#3a2410', accent: '#fdba74',
    synopsis: 'A deep dive into how JavaScript really works: scope, closures, this, prototypes and types. Dense, but it makes the language feel logical.',
    ideas: ['Scope and closures explain most “weird” bugs.', 'this is decided by how a function is called.', 'Learn coercion rules instead of fearing them.'],
    note: 'Slow reading, huge payoff — my JavaScript got sharper after it.',
    link: 'https://m.media-amazon.com/images/I/71LCi6lP1RL._SL1500_.jpg',
  },
  {
    id: 'deepwork', title: 'Deep Work', author: 'Cal Newport', year: 2016,
    genre: 'Focus', tag: 'Focus', bg: '#1f2f55', accent: '#a5b4fc',
    synopsis: 'Why distraction-free, high-concentration work is becoming rare and valuable, and how to build routines that protect it.',
    ideas: ['Schedule deep-work blocks like meetings.', 'Reduce shallow tasks and notifications.', 'End the day with a shutdown ritual.'],
    note: 'The reason my phone stays in another room while I build.',
  },
  {
    id: 'atomic', title: 'Atomic Habits', author: 'James Clear', year: 2018,
    genre: 'Habits', tag: 'Life Changing', bg: '#4a2a12', accent: '#ffe08a',
    synopsis: 'Tiny changes, repeated daily, compound into remarkable results. A practical system for building good habits and breaking bad ones.',
    ideas: ['Make it obvious, attractive, easy and satisfying.', 'Aim to become the kind of person who does it.', 'Design your environment so the right choice is the easy one.'],
    note: 'One percent a day is how I approach learning to code, too.',
  },
];

const stack = [
  { name: 'React', desc: 'UI Library', accent: '#61dafb', bg: '#0d2a35', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', tag: <FlutterDashTwoToneIcon/> },
  { name: 'JavaScript', desc: 'Core Language', accent: '#f7df1e', bg: '#2a2600', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', tag: <DataObjectTwoToneIcon/> },
  { name: 'Node.js', desc: 'Backend Runtime', accent: '#68a063', bg: '#0d2010', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', tag:<RunningWithErrorsTwoToneIcon/> },
  { name: 'Laravel', desc: 'PHP Framework', accent: '#ff2d20', bg: '#2a0800', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg', tag:<CropRotateTwoToneIcon/>},
  { name: 'MongoDB', desc: 'NoSQL Database', accent: '#47a248', bg: '#0d2010', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', tag:<StorageIcon/> },
  { name: 'Tailwind', desc: 'CSS Framework', accent: '#38bdf8', bg: '#0d2535', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', tag:<FormatPaintIcon /> },
];

/* ───────────────────────── HELPERS ───────────────────────── */

const N = books.length;            // 7 books
const COPIES = 3;                  // shelf is rendered 3x so it loops forever
const TOTAL = N * COPIES;          // 21 tapes (virtual index v = copy*N + i)
const HALF = TOTAL / 2;
const START = 3;                   // opens on Clean Code
const YEAR_MIN = 1930;
const YEAR_MAX = 2020;
const YEARS = Array.from({ length: YEAR_MAX - YEAR_MIN + 1 }, (_, i) => YEAR_MIN + i);

const mod = (a, n) => ((a % n) + n) % n;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Measured sizes for the arc. ws = spine width, d = cover width, U = depth falloff.
function makeGeo(H, narrow) {
  const ws = (H * 142) / 840;
  const d = (H * 474) / 900;
  const gap = H * 0.035;
  const U = H * (narrow ? 1.05 : 1.3);
  // Screen-x table: integral of scale(u) so far spines pack tighter.
  const len = Math.ceil((3 * U) / 2) + 2;
  const XS = new Float32Array(len);
  for (let i = 1; i < len; i++) {
    const u = (i - 1) * 2;
    XS[i] = XS[i - 1] + 2 / (1 + Math.pow(u / U, 1.6));
  }
  return { H, ws, d, gap, U, XS };
}

function xsc(g, u) {
  const a = Math.abs(u) / 2;
  const i = Math.min(g.XS.length - 2, Math.floor(a));
  const f = a - i;
  return Math.sign(u) * (g.XS[i] + (g.XS[i + 1] - g.XS[i]) * f);
}

/* ───────────────────────── HERO (cyberpunk) ───────────────────────── */

// Stat arcs: concentric, centred off-canvas left so they sweep in from the subject.
const ARC_CX = -110;
const ARC_CY = 300;
const ARCS = [
  { r: 330, a0: -92, a1: 16, dot: -46, num: '3', suf: 'rd', label: 'YEAR STUDENT' },
  { r: 395, a0: -56, a1: 60, dot: 2, num: '19', suf: '+', label: 'BOOKS READ' },
  { r: 460, a0: -14, a1: 72, dot: 44, num: '49', suf: '+', label: 'PROJECTS BUILT' },
];
const polar = (r, deg) => {
  const t = (deg * Math.PI) / 180;
  return [ARC_CX + r * Math.cos(t), ARC_CY + r * Math.sin(t)];
};

function Hero() {
  const heroRef = useRef(null);
  const photoRef = useRef(null);
  const revealRef = useRef(null);
  const gridRef = useRef(null);

  // One rAF loop drives both mouse effects: grid parallax + spotlight reveal.
  useEffect(() => {
    const hero = heroRef.current;
    const reduce = prefersReduced();
    const m = { x: -999, y: -999, nx: 0.5, ny: 0.5 };   // raw pointer target
    const c = { x: -999, y: -999, ox: 0, oy: 0 };       // eased values
    let raf;

    const onMove = (e) => {
      const r = hero.getBoundingClientRect();
      m.x = e.clientX;
      m.y = e.clientY;
      m.nx = (e.clientX - r.left) / r.width;
      m.ny = (e.clientY - r.top) / r.height;
      if (c.x === -999) { c.x = m.x; c.y = m.y; }       // don't sweep in from offscreen
    };
    const onLeave = () => { m.x = -999; m.y = -999; m.nx = 0.5; m.ny = 0.5; c.x = -999; c.y = -999; };

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);

    const tick = () => {
      if (!reduce) {
        // spotlight: lerp 0.1 toward the real cursor
        if (c.x !== -999) {
          c.x += (m.x - c.x) * 0.1;
          c.y += (m.y - c.y) * 0.1;
        }
        const pr = photoRef.current.getBoundingClientRect();
        const lx = c.x === -999 ? -999 : c.x - pr.left;
        const ly = c.x === -999 ? -999 : c.y - pr.top;
        revealRef.current.style.setProperty('--mx', `${lx}px`);
        revealRef.current.style.setProperty('--my', `${ly}px`);

        // grid parallax: target = (cursor − .5) × 16px, lerp 0.06
        c.ox += ((m.nx - 0.5) * 16 - c.ox) * 0.06;
        c.oy += ((m.ny - 0.5) * 16 - c.oy) * 0.06;
        gridRef.current.setAttribute('x', c.ox.toFixed(2));
        gridRef.current.setAttribute('y', c.oy.toFixed(2));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const photo = { backgroundImage: `url(${profileImg})` };

  return (
    <div ref={heroRef} className={styles.hero}>
      {/* 1 · grid */}
      <svg className={styles.heroGrid} width="100%" height="100%" aria-hidden="true">
        <defs>
          <pattern ref={gridRef} id="pbGrid" width="48" height="48" patternUnits="userSpaceOnUse" x="0" y="0">
            <path d="M48 0H0V48" fill="none" stroke="#8fb8e0" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pbGrid)" />
      </svg>
      <div className={styles.heroGlow} />

      {/* 2 + 3 · base photo and cursor-spotlight reveal */}
      <div ref={photoRef} className={styles.photoWrap}>
        <div className={styles.photoInner}>
          <div className={styles.photoBase} style={photo} role="img" aria-label="Abdul Kadir" />
          <div ref={revealRef} className={styles.photoReveal} style={photo} aria-hidden="true" />
        </div>
      </div>
      <div className={styles.heroShade} />

      {/* 4 · stats on fading arcs */}
      <div className={styles.arcs} aria-hidden="true">
        <svg viewBox="0 0 380 700" preserveAspectRatio="xMaxYMid meet" className={styles.arcsSvg}>
          <defs>
            {ARCS.map((a, i) => {
              const [sx, sy] = polar(a.r, a.a0);
              const [ex, ey] = polar(a.r, a.a1);
              return (
                <linearGradient key={i} id={`pbArc${i}`} gradientUnits="userSpaceOnUse" x1={sx} y1={sy} x2={ex} y2={ey}>
                  <stop offset="0%" stopColor="#fff" stopOpacity="0" />
                  <stop offset="22%" stopColor="#fff" stopOpacity="0.5" />
                  <stop offset="55%" stopColor="#fff" stopOpacity="0.5" />
                  <stop offset="85%" stopColor="#fff" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
              );
            })}
          </defs>
          {ARCS.map((a, i) => {
            const [sx, sy] = polar(a.r, a.a0);
            const [ex, ey] = polar(a.r, a.a1);
            const [dx, dy] = polar(a.r, a.dot);
            const len = a.r * (((a.a1 - a.a0) * Math.PI) / 180);
            const lineDelay = 0.4 + i * 0.22;
            const markDelay = lineDelay + 0.9;
            return (
              <g key={i}>
                <path
                  className={styles.arcLine}
                  d={`M ${sx} ${sy} A ${a.r} ${a.r} 0 0 1 ${ex} ${ey}`}
                  fill="none"
                  stroke={`url(#pbArc${i})`}
                  strokeWidth="1.1"
                  style={{ '--len': len, animationDelay: `${lineDelay}s` }}
                />
                <circle className={styles.arcRing} cx={dx} cy={dy} r="7" fill="none" stroke="#f8c61a" strokeOpacity="0.5"
                  style={{ animationDelay: `${markDelay + 0.3}s` }} />
                <circle className={styles.arcDot} cx={dx} cy={dy} r="3.4" fill="#f8c61a"
                  style={{ animationDelay: `${markDelay}s` }} />
                <text className={styles.arcText} x={dx + 16} y={dy + 4} fill="#fff" fontSize="32" fontWeight="700" letterSpacing="-1"
                  style={{ animationDelay: `${markDelay + 0.15}s` }}>
                  {a.num}
                  <tspan fontSize="19" dy="-10" fill="#f8c61a">{a.suf}</tspan>
                </text>
                <text className={styles.arcText} x={dx + 18} y={dy + 22} fill="#fff" fontSize="8.5" fontWeight="600" letterSpacing="2" opacity="0.8"
                  style={{ animationDelay: `${markDelay + 0.3}s` }}>
                  {a.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* 5 · text block */}
      <div className={styles.heroText}>
        <p className={`${styles.heroRise} ${styles.eyebrow}`} style={{ animationDelay: '0.15s' }}>
          <CodeIcon style={{ fontSize: 14 }} /> Developer &amp; <em>Reader</em>
        </p>
        <h1 className={`${styles.heroRise} ${styles.heroTitle}`} style={{ animationDelay: '0.3s' }}>
          <span className={styles.t1}>Abdul</span><br />
          <span className={styles.t2}>Kadir</span> <span className={styles.t1}>MD</span>
        </h1>
        <p className={`${styles.heroRise} ${styles.heroBio}`} style={{ animationDelay: '0.5s' }}>
          I'm a software developer who believes great code and great books share the same soul —
          clarity, purpose, and depth. When I'm not building web apps, I'm deep in a book,
          collecting ideas that shape how I think and build.
        </p>
        <a href="#reading" className={`${styles.heroRise} ${styles.heroCta}`} style={{ animationDelay: '0.7s' }}>
          <span className={styles.ctaShine} />
          <span className={styles.ctaLabel}>Open the shelf</span>
          <span className={styles.ctaArrow}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </div>
  );
}

/* ───────────────────────── BOOK ART (pure CSS) ───────────────────────── */

function SpineArt({ book }) {
  return (
    <div className={styles.spArt}>
      <i className={styles.spDot} />
      <span className={styles.spTitle}>{book.title}</span>
      <span className={styles.spAuthor}>ABDUL</span>
      <b className={styles.spBox}>BOOK</b>
    </div>
  );
}

function CoverArt({ book }) {
  return (
    <div className={styles.art}>
      <span className={styles.artKicker}>FROM ABDUL’S SHELF</span>
      <span className={styles.artTitle}>{book.title}</span>
      <div className={styles.artPic}><i /><i /><i /></div>
      <div className={styles.artFoot}>
        <span>{book.author}</span>
        <b>BOOK</b>
      </div>
    </div>
  );
}

/* Caption line: new text slides up into a mask, old text slides out. */
function MaskLine({ cap, className, render }) {
  return (
    <div className={styles.mask}>
      {cap.prev !== null && (
        <span key={`p${cap.prev}-${cap.cur}`} className={`${className} ${styles.leave}`} style={{ '--dir': cap.dir }}>
          {render(books[cap.prev])}
        </span>
      )}
      <span key={`c${cap.cur}`} className={`${className} ${styles.enter}`} style={{ '--dir': cap.dir }}>
        {render(books[cap.cur])}
      </span>
    </div>
  );
}

/* ───────────────────────── BLACK READER WINDOW ───────────────────────── */

function BookReader({ book, fromRect, getRect, onClose }) {
  const rootRef = useRef(null);
  const posterRef = useRef(null);
  const closing = useRef(false);
  const FULL = 'inset(0px 0px 0px 0px round 0px)';

  const clipFor = (r) => {
    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    return `inset(${r.top}px ${vw - r.right}px ${vh - r.bottom}px ${r.left}px round 3px)`;
  };

  // Open: a black sheet grows straight out of the cover into the full screen.
  useLayoutEffect(() => {
    const el = rootRef.current;
    const reduce = prefersReduced();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    el.animate([{ clipPath: clipFor(fromRect) }, { clipPath: FULL }], {
      duration: reduce ? 1 : 1050, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'both',
    });
    el.querySelectorAll('[data-rise]').forEach((n, i) => {
      n.animate([{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }], {
        duration: reduce ? 1 : 900, delay: reduce ? 0 : 620 + i * 75,
        easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both',
      });
    });
    posterRef.current.animate(
      [{ clipPath: 'circle(0% at 30% 40%)' }, { clipPath: 'circle(140% at 30% 40%)' }],
      { duration: reduce ? 1 : 1400, delay: reduce ? 0 : 520, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'both' }
    );
    return () => { document.body.style.overflow = prevOverflow; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close: shrink back into the current cover.
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    const el = rootRef.current;
    const reduce = prefersReduced();
    const a = el.animate([{ clipPath: FULL }, { clipPath: clipFor(getRect()) }], {
      duration: reduce ? 1 : 850, easing: 'cubic-bezier(.76,0,.18,1)', fill: 'both',
    });
    a.finished.then(onClose).catch(onClose);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getRect, onClose]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close]);

  return createPortal(
    <div ref={rootRef} className={styles.reader} role="dialog" aria-modal="true" aria-label={book.title}>
      {/* close button lives at the top-RIGHT so it never overlaps the floating Home button */}
      <button type="button" className={styles.readerClose} onClick={close}>
        CLOSE <span>ESC</span>
      </button>
      <span className={styles.readerBrand}>ABDUL — READING ARCHIVE</span>

      <div className={styles.readerGrid}>
        <div className={styles.readerText}>
          <div className={styles.rMask}><div data-rise className={styles.rLabel}>{book.author} / {book.tag}</div></div>
          <div className={styles.rMask}><h3 data-rise className={styles.rTitle} style={{ color: book.accent }}>{book.title}</h3></div>
          <div className={styles.rMask}><div data-rise className={styles.rMeta}>{book.year} / {book.genre}</div></div>
          <div className={styles.rMask}><p data-rise className={styles.rSyn}>{book.synopsis}</p></div>
          <div className={styles.rMask}>
            <ul data-rise className={styles.rIdeas}>
              {book.ideas.map((t, i) => (
                <li key={i}><b style={{ background: book.accent }} />{t}</li>
              ))}
            </ul>
          </div>
          <div className={styles.rMask}><p data-rise className={styles.rNote}>“{book.note}”</p></div>
          {book.link && (
            <div className={styles.rMask}>
              <a data-rise className={styles.rBtn} href={book.link} target="_blank" rel="noreferrer">
                OPEN BOOK PAGE <span>ABUDI</span>
              </a>
            </div>
          )}
        </div>

        <div className={styles.readerPoster} style={{ '--ac': book.accent }}>
          <div ref={posterRef} className={styles.bigCover} style={{ '--bg': book.bg, '--ac': book.accent }}>
            <CoverArt book={book} />
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ───────────────────────── READING ARCHIVE (curved shelf) ───────────────────────── */

function ReadingArchive() {
  const panelRef = useRef(null);
  const shelfRef = useRef(null);
  const tapeRefs = useRef([]);
  const spineRefs = useRef([]);
  const coverRefs = useRef([]);
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const updateRef = useRef(() => {});
  const lifts = useRef(new Float32Array(TOTAL));

  const [H, setH] = useState(340);
  const geo = useRef(makeGeo(340, false));
  const st = useRef({
    s: START + N, T: START + N, tiltX: 0, tiltY: 0,
    px: null, py: 0, pw: 1, hover: -1, dragging: false,
    readerOpen: false, active: START, dotYear: books[START].year,
  });

  const [cap, setCap] = useState({ cur: START, prev: null, dir: 1 });
  const [reader, setReader] = useState(null);

  // Remove the outgoing caption span once its slide finishes.
  useEffect(() => {
    if (cap.prev === null) return undefined;
    const t = setTimeout(() => setCap((c) => ({ ...c, prev: null })), 720);
    return () => clearTimeout(t);
  }, [cap.cur, cap.prev]);

  // Size the arc to the panel width.
  useEffect(() => {
    const el = panelRef.current;
    const apply = () => {
      const w = el.clientWidth;
      const h = Math.round(w < 640 ? clamp(w * 0.62, 180, 260) : clamp(w * 0.36, 260, 400));
      geo.current = makeGeo(h, w < 768);
      setH(h);
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The one animation loop.
  useEffect(() => {
    const S = st.current;
    const reduce = prefersReduced();
    const hidden = new Uint8Array(TOTAL);
    const P = 1400; // CSS perspective

    const update = (dt) => {
      const g = geo.current;
      const { H: h, ws, d, gap, U } = g;
      const B = (r) => (Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5);
      // Arc length from the centre; the open cover pushes its neighbours apart.
      const F = (r) => r * (ws + gap) + (d - ws + 1.4 * gap) * B(r);
      const scl = (u) => 1 / (1 + Math.pow(Math.abs(u) / U, 1.6));

      // spring
      if (reduce) S.s = S.T;
      else S.s += (S.T - S.s) * (1 - Math.exp(-(S.dragging ? 18 : 5.2) * dt));
      const loop = TOTAL * 4;
      if (S.s > loop) { S.s -= TOTAL * 3; S.T -= TOTAL * 3; }
      else if (S.s < -loop) { S.s += TOTAL * 3; S.T += TOTAL * 3; }

      // active book → caption swap
      const a = mod(Math.round(S.s), N);
      if (a !== S.active) {
        const prev = S.active;
        S.active = a;
        setCap({ cur: a, prev, dir: Math.sign(S.T - S.s) || 1 });
      }

      // cover tilt follows the pointer
      const settled = Math.abs(S.T - S.s) < 0.3 && !S.readerOpen;
      const px = S.px === null ? 0 : S.px;
      const onCover = settled && S.px !== null && Math.abs(px) < d * 0.55 && Math.abs(S.py) < h * 0.55;
      const tyT = onCover ? clamp(px / (d * 0.55), -1, 1) * 8 : (px / S.pw) * 4;
      const txT = onCover ? -clamp(S.py / (h / 2), -1, 1) * 5 : 0;
      const kt = 1 - Math.exp(-7 * dt);
      S.tiltY += (tyT - S.tiltY) * kt;
      S.tiltX += (txT - S.tiltX) * kt;

      for (let v = 0; v < TOTAL; v++) {
        const el = tapeRefs.current[v];
        if (!el) continue;
        const r = mod(v - S.s + HALF, TOTAL) - HALF;
        const o = smooth(Math.max(0, 1 - Math.abs(r)));   // 0 = spine, 1 = open cover
        const u = F(r);

        if (Math.abs(u) > U * 1.95) {
          if (!hidden[v]) { el.style.visibility = 'hidden'; hidden[v] = 1; }
          continue;
        }
        if (hidden[v]) { el.style.visibility = 'visible'; hidden[v] = 0; }

        const target = S.hover === v && Math.abs(r) > 0.5 && !S.dragging ? 1 : 0;
        lifts.current[v] += (target - lifts.current[v]) * (1 - Math.exp(-12 * dt));
        const lift = lifts.current[v];

        const sc = scl(u);
        const k = 1 / sc;                                  // depth that yields this on-screen scale
        const z = P * (1 - k) + o * h * 0.1;
        const x = xsc(g, u) * k;
        const y = (h * 0.5 * (1 - sc) * 0.42 + o * h * 0.012 - lift * h * 0.05) * k; // far tapes sink → bowl
        const ry = -Math.sign(u) * Math.min(1, Math.abs(u) / U) * 26 * (1 - o) - 90 * o + S.tiltY * o;
        const rx = S.tiltX * o;

        el.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        el.style.zIndex = String(Math.round(3000 + z));
        spineRefs.current[v].style.setProperty('--shade', Math.min(0.6, o * 0.55 + (1 - sc) * 0.32).toFixed(3));
        const cv = coverRefs.current[v];
        cv.style.setProperty('--shade', ((1 - o) * 0.82).toFixed(3));
        cv.style.visibility = o > 0.01 ? 'visible' : 'hidden';
      }

      // play ring
      if (ringRef.current) {
        const rs = S.readerOpen ? 0 : smooth(Math.max(0, 1 - Math.abs(S.T - S.s) * 3));
        ringRef.current.style.transform = `scale(${rs})`;
      }

      // timeline dot
      const i0 = Math.floor(S.s);
      const f = S.s - i0;
      const b0 = mod(i0, N);
      const b1 = mod(i0 + 1, N);
      const y0 = books[b0].year;
      const y1 = books[b1].year;
      const yr = b1 === 0 && b0 === N - 1 ? (f < 0.5 ? y0 : y1) : y0 + (y1 - y0) * f;
      S.dotYear += (yr - S.dotYear) * (1 - Math.exp(-14 * dt));
      if (dotRef.current) dotRef.current.style.left = `${((S.dotYear - YEAR_MIN) / (YEAR_MAX - YEAR_MIN)) * 100}%`;
    };

    updateRef.current = update;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      update(dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Horizontal wheel / trackpad scrubs the shelf; vertical scroll still scrolls the page.
  useEffect(() => {
    const el = shelfRef.current;
    const S = st.current;
    let timer;
    const onWheel = (e) => {
      if (S.readerOpen || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const g = geo.current;
      S.T += (e.deltaX / (g.ws + g.gap)) * 0.5;
      clearTimeout(timer);
      timer = setTimeout(() => { S.T = Math.round(S.T); }, 160);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => { el.removeEventListener('wheel', onWheel); clearTimeout(timer); };
  }, []);

  const step = (dir) => { st.current.T = Math.round(st.current.T) + dir; };

  const getCoverRect = useCallback(() => {
    const v = mod(Math.round(st.current.s), TOTAL);
    return coverRefs.current[v].getBoundingClientRect();
  }, []);

  const openReader = () => {
    const S = st.current;
    if (S.readerOpen) return;
    const t = Math.round(S.s);
    S.s = t; S.T = t;            // snap
    S.readerOpen = true;
    updateRef.current(0);        // project the cover now so its rect is exact
    const r = getCoverRect();
    setReader({ book: books[mod(t, N)], rect: { top: r.top, left: r.left, right: r.right, bottom: r.bottom } });
  };

  const closeReader = useCallback(() => {
    st.current.readerOpen = false;
    setReader(null);
  }, []);

  const clickTape = (v) => {
    const S = st.current;
    const r = mod(v - S.s + HALF, TOTAL) - HALF;
    if (Math.abs(r) < 0.5) openReader();
    else S.T = Math.round(S.T + r);
  };

  const onPointerDown = (e) => {
    const S = st.current;
    if (S.readerOpen || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const startX = e.clientX;
    const T0 = S.T;
    const target = e.target.closest('[data-v]');
    let moved = false;
    const move = (ev) => {
      const dx = ev.clientX - startX;
      if (!moved && Math.abs(dx) > 5) { moved = true; S.dragging = true; }
      if (moved) S.T = T0 - dx / (geo.current.ws + geo.current.gap);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      S.dragging = false;
      if (moved) S.T = Math.round(S.T);
      else if (target) clickTape(Number(target.dataset.v));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };

  const onPointerMove = (e) => {
    const S = st.current;
    const rect = shelfRef.current.getBoundingClientRect();
    S.px = e.clientX - (rect.left + rect.width / 2);
    S.py = e.clientY - (rect.top + rect.height / 2);
    S.pw = rect.width;
    const t = e.target.closest ? e.target.closest('[data-v]') : null;
    S.hover = t ? Number(t.dataset.v) : -1;
  };

  const onPointerLeave = () => { st.current.px = null; st.current.hover = -1; };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    else if (e.key === 'Enter') { e.preventDefault(); openReader(); }
  };

  const onTimelineClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const yr = YEAR_MIN + clamp((e.clientX - rect.left) / rect.width, 0, 1) * (YEAR_MAX - YEAR_MIN);
    let best = 0;
    let bd = Infinity;
    books.forEach((b, i) => { const dd = Math.abs(b.year - yr); if (dd < bd) { bd = dd; best = i; } });
    const S = st.current;
    const half = Math.floor(N / 2);
    const diff = mod(best - mod(Math.round(S.T), N) + half, N) - half; // shortest way round
    S.T = Math.round(S.T) + diff;
  };

  const vars = {
    '--H': `${H}px`,
    '--ws': `${(H * 142) / 840}px`,
    '--d': `${(H * 474) / 900}px`,
  };

  return (
    <div
      ref={panelRef}
      className={styles.archive}
      style={vars}
      tabIndex={0}
      onKeyDown={onKeyDown}
      aria-label="Reading archive: use arrow keys, drag, or the arrows to browse, Enter to open"
    >
      <div className={styles.aTop}>
        <div><b>ABDUL</b><i /><span>READING ARCHIVE</span></div>
        <div><span>{N} BOOKS</span><span className={styles.hideSm}>SHELF 01</span></div>
      </div>

      {/* halftone name instead of kanji */}
      <div className={`${styles.kanji} ${styles.kanjiL}`} aria-hidden="true">ABDUL</div>
      <div className={`${styles.kanji} ${styles.kanjiR}`} aria-hidden="true">KADIR</div>
      <div className={styles.floor} />

      <div
        ref={shelfRef}
        className={styles.shelf}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
      >
        {Array.from({ length: TOTAL }, (_, v) => {
          const b = books[v % N];
          return (
            <div
              key={v}
              data-v={v}
              ref={(el) => { tapeRefs.current[v] = el; }}
              className={styles.tape}
              style={{ '--bg': b.bg, '--ac': b.accent }}
            >
              <div className={styles.sp} ref={(el) => { spineRefs.current[v] = el; }}><SpineArt book={b} /></div>
              <div className={styles.cv} ref={(el) => { coverRefs.current[v] = el; }}><CoverArt book={b} /></div>
            </div>
          );
        })}
      </div>

      <button ref={ringRef} type="button" className={styles.playRing} onClick={openReader} aria-label="Read this book">
        <svg viewBox="0 0 12 12" width="12" height="12"><path d="M2 1l9 5-9 5z" fill="currentColor" /></svg>
      </button>

      <div className={styles.caption}>
        <MaskLine cap={cap} className={styles.capTitle} render={(b) => b.title} />
        <MaskLine cap={cap} className={styles.capSub} render={(b) => `${b.author.toUpperCase()} / ${b.tag.toUpperCase()}`} />
        <i className={styles.capRule} />
        <MaskLine cap={cap} className={styles.capYear} render={(b) => `${b.year} — ${b.genre.toUpperCase()}`} />
      </div>

      <button type="button" className={`${styles.arrow} ${styles.arrowL}`} onClick={() => step(-1)} aria-label="Previous book">
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M6 1L1 6l5 5M1 6h23" /></svg>
      </button>
      <button type="button" className={`${styles.arrow} ${styles.arrowR}`} onClick={() => step(1)} aria-label="Next book">
        <svg width="24" height="12" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M18 1l5 5-5 5M23 6H0" /></svg>
      </button>

      <div className={styles.timeline} onClick={onTimelineClick} aria-label="Timeline of publication years">
        <div className={styles.tlLine} />
        {YEARS.map((y) => {
          const major = y % 10 === 0;
          return <i key={y} className={major ? styles.tickMajor : styles.tick} style={{ left: `${((y - YEAR_MIN) / (YEAR_MAX - YEAR_MIN)) * 100}%` }} />;
        })}
        {YEARS.filter((y) => y % 10 === 0).map((y, i, arr) => (
          <em
            key={y}
            className={`${styles.tlLabel} ${i === 0 ? styles.tlFirst : ''} ${i === arr.length - 1 ? styles.tlLast : ''}`}
            style={{ left: `${((y - YEAR_MIN) / (YEAR_MAX - YEAR_MIN)) * 100}%` }}
          >{y}</em>
        ))}
        <span ref={dotRef} className={styles.tlDot} />
      </div>

      <div className={styles.grain} />

      {reader && (
        <BookReader book={reader.book} fromRect={reader.rect} getRect={getCoverRect} onClose={closeReader} />
      )}
    </div>
  );
}

/* ───────────────────────── STACK (3D perspective ring) ───────────────────────── */

const RING_N = stack.length * 4;       // 24 cards on the cylinder
const RING_STEP = 360 / RING_N;
const RING_CULL = 50;                  // hide the back half

function StackRing() {
  const panelRef = useRef(null);
  const cardRefs = useRef([]);
  const starA = useRef(null);
  const starB = useRef(null);
  const [dim, setDim] = useState({ R: 880, cw: 170, ch: 230 });
  const dimRef = useRef(dim);
  const ctl = useRef({ phase: 0, nudgeT: 0, nudgeC: 0, paused: false });

  useEffect(() => { dimRef.current = dim; }, [dim]);

  useEffect(() => {
    const el = panelRef.current;
    const apply = () => {
      const R = clamp(el.clientWidth * 0.8, 520, 900);
      const cw = Math.round(R / 5.2);
      setDim({ R, cw, ch: Math.round(cw * 1.35) });
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Starfield: each layer is one 1px div whose box-shadow list is the whole sky.
  useEffect(() => {
    const make = (count, blur, aMin, aMax) =>
      Array.from({ length: count }, () =>
        `${(Math.random() * 100).toFixed(2)}% ${(Math.random() * 100).toFixed(2)}% ${blur}px 0 rgba(255,255,255,${(aMin + Math.random() * (aMax - aMin)).toFixed(2)})`
      ).join(',');
    if (starA.current) starA.current.style.boxShadow = make(150, 0, 0.05, 0.3);
    if (starB.current) starB.current.style.boxShadow = make(18, 1.2, 0.35, 0.7);
  }, []);

  useEffect(() => {
    const c = ctl.current;
    const reduce = prefersReduced();
    let raf;
    let last = performance.now();

    const place = () => {
      const { R } = dimRef.current;
      for (let i = 0; i < RING_N; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        const a = ((((i * RING_STEP + c.phase) % 360) + 540) % 360) - 180;
        if (Math.abs(a) > RING_CULL) { el.style.visibility = 'hidden'; continue; }
        el.style.visibility = 'visible';
        const r = (a * Math.PI) / 180;
        const cs = Math.cos(r);
        // Camera sits at the ring centre, so each card is tangent to the cylinder and faces it.
        el.style.transform = `translate3d(${R * Math.sin(r)}px,0,${R * (1 - cs)}px) rotateY(${-a}deg)`;
        el.style.filter = `brightness(${Math.max(0.35, 1 - 0.9 * (1 / cs - 1)).toFixed(3)})`;
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!reduce && !c.paused) c.phase -= 3 * dt;
      const dn = (c.nudgeT - c.nudgeC) * (1 - Math.exp(-6 * dt));
      c.nudgeC += dn;
      c.phase += dn;
      place();
      raf = requestAnimationFrame(tick);
    };
    const onVis = () => { last = performance.now(); };   // no jump after a background tab
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  const nudge = (dir) => { ctl.current.nudgeT += dir * RING_STEP; };

  return (
    <div
      ref={panelRef}
      className={styles.stackPanel}
      style={{ '--R': `${dim.R}px`, '--cw': `${dim.cw}px`, '--ch': `${dim.ch}px` }}
      onMouseEnter={() => { ctl.current.paused = true; }}
      onMouseLeave={() => { ctl.current.paused = false; }}
    >
      <div className={styles.stackBg} />
      <div ref={starA} className={styles.stars} />
      <div ref={starB} className={styles.stars} />

      <div className={styles.vBadge}>
        <i>
          {/* sparkle icon */}
          <TerminalTwoToneIcon/>
        </i>
        <b>Tools I reach for every day</b>
      </div>

      <div className={styles.ring}>
        {Array.from({ length: RING_N }, (_, i) => {
          const s = stack[i % stack.length];
          return (
            <div
              key={i}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={styles.techCard}
              style={{ '--accent': s.accent, '--bg': s.bg }}
            >
              <span className={styles.techTag}>{s.tag}</span>
              <div className={styles.techIcon}><img src={s.icon} alt="" /></div>
              <span className={styles.techName}>{s.name}</span>
              <span className={styles.techDesc}>{s.desc}</span>
              <div className={styles.techDots}><span /><span /><span /></div>
              <div className={styles.techEdge} />
            </div>
          );
        })}
      </div>

      <div className={styles.stackBtns}>
        <button type="button" className={styles.glowBtn} onClick={() => nudge(1)}><span><ArrowBackIosTwoToneIcon/> Prev</span></button>
        <button type="button" className={styles.glowBtn} onClick={() => nudge(-1)}><span>Next <ArrowForwardIosTwoToneIcon/></span></button>
      </div>
    </div>
  );
}

/* ───────────────────────── PAGE ───────────────────────── */

function PersonalBody() {
  return (
    <section className={styles.container}>

      {/* ── Hero ── */}
      <Hero />

      {/* ── Reading Hobby ── */}
      <div id="reading" className={styles.hobbySection}>
        <div className={styles.sectionLabel}>
          <AutoStoriesIcon style={{ fontSize: 18 }} />
          <span>My Hobby</span>
        </div>
        <h2 className={styles.sectionTitle}>I Love Reading</h2>
        <p className={styles.sectionSub}>
          Books are my second world. Drag the shelf, then click the front cover to open a book.
        </p>
        <ReadingArchive />
      </div>

      {/* ── Client Comments ── */}
      <div className={styles.clientsSection}>
        <div className={styles.sectionLabel}>
          <FormatQuoteIcon style={{ fontSize: 18 }} />
          <span>What Clients Say</span>
        </div>
        <h2 className={styles.sectionTitle}>Happy Clients</h2>
        <p className={styles.sectionSub}>People I've worked with and what they think.</p>

        <div className={styles.scrollTrack}>
          {clients.map((c, i) => (
            <div key={i} className={styles.clientCard} style={{ '--accent': c.color }}>
              <div className={styles.clientTop}>
                <div className={styles.clientAvatar} style={{ background: c.color }}>{c.avatar}</div>
                <div>
                  <p className={styles.clientName}>{c.name}</p>
                  <p className={styles.clientRole}>{c.role}</p>
                </div>
              </div>
              <div className={styles.clientStars}>
                {[...Array(c.stars)].map((_, s) => (
                  <StarIcon key={s} style={{ fontSize: 16, color: '#f8c61a' }} />
                ))}
              </div>
              <p className={styles.clientComment}>"{c.comment}"</p>
              <div className={styles.clientAccentLine} />
            </div>
          ))}
        </div>
      </div>

      {/* ── Skills ── */}
      <div className={styles.skillsSection}>
        <div className={styles.sectionLabel}>
          <CodeIcon style={{ fontSize: 18 }} />
          <span>What I Build With</span>
        </div>
        <h2 className={styles.sectionTitle}>My Stack <TerminalTwoToneIcon/></h2>
        <p className={styles.sectionSub}>The tools I reach for every day — tried, tested, trusted.</p>
        <StackRing />
      </div>

    </section>
  );
}

export default PersonalBody;