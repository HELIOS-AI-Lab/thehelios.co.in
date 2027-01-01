import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { INTRO_EVERY, INTRO_SEEN } from '@/lib/intro';
import { siteConfig } from '@/lib/site';
import css from './Hero.module.css';

/** Seconds. Accounts drift apart, are pulled together, then open into orbits. */
const GATHER = 1.5;
const OPEN = 3.1;
const END = 4.8;

/** Accounts of the scene, with their starting place inside the stage (-0.5 to 0.5). */
const ACCOUNTS = [
  { name: 'Zerodha', x: -0.34, y: -0.32 },
  { name: 'Groww', x: 0.3, y: -0.38 },
  { name: 'Upstox', x: 0.02, y: -0.08 },
  { name: 'CAS statement', x: -0.32, y: 0.16 },
  { name: 'Angel One', x: 0.33, y: 0.1 },
  { name: 'ICICI Direct', x: 0.06, y: 0.38 },
];
const DOTS = 80; // per account
const TILT = -0.24;
const FLAT = 0.42;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const inOut = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2);
const out = (v: number) => 1 - (1 - v) ** 4;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

type Dot = { account: number; angle: number; dist: number; lag: number; size: number; gold: boolean; lead: boolean };

function makeDots(): Dot[] {
  return ACCOUNTS.flatMap((_, account) =>
    Array.from({ length: DOTS }, (_, i) => ({
      account,
      angle: i === 0 ? account * 2.4 : Math.random() * Math.PI * 2,
      dist: i === 0 ? 0 : Math.sqrt(Math.random()),
      lag: Math.random() * 0.25,
      size: i === 0 ? 5 : 0.8 + Math.random() * 1.3,
      gold: i === 0 || Math.random() < 0.25,
      lead: i === 0,
    }))
  );
}

/** One frame. `t` is the time in the opening, `spin` the running time of the orbits. */
function draw(
  ctx: CanvasRenderingContext2D,
  box: { w: number; h: number; cx: number; cy: number; stage: number; stageH: number; textRight: number; textBottom: number; font: string },
  dots: Dot[],
  logo: HTMLImageElement,
  t: number,
  spin: number
) {
  const { w, h, cx, cy, stage, stageH, textRight, textBottom } = box;
  const cos = Math.cos(TILT);
  const sin = Math.sin(TILT);
  const open = out(clamp((t - OPEN) / 1.6));
  ctx.clearRect(0, 0, w, h);

  ctx.lineWidth = 1;
  ctx.strokeStyle = `rgba(185,201,226,${0.16 * open})`;
  ACCOUNTS.forEach((_, i) => {
    const r = stage * (0.24 + i * 0.13) * open;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * FLAT, TILT, 0, Math.PI * 2);
    ctx.stroke();
  });

  const front: (() => void)[] = [];
  const labels: (() => void)[] = [];
  for (const d of dots) {
    const a = ACCOUNTS[d.account];
    const gather = inOut(clamp((t - GATHER - d.account * 0.06 - d.lag) / 1));
    const spread = out(clamp((t - OPEN - d.account * 0.05 - d.lag * 0.5) / 1.5));

    const drift = spin * 0.5 + d.angle;
    const x0 = cx + a.x * stage + Math.cos(drift) * d.dist * stage * 0.085;
    const y0 = cy + a.y * stageH + Math.sin(drift) * d.dist * stage * 0.085;
    // Bend the way in, so the dots fall towards the centre instead of sliding to it
    const bend = Math.sin(gather * Math.PI) * stage * 0.14;
    const x1 = mix(x0, cx, gather) + bend * -a.y;
    const y1 = mix(y0, cy, gather) + bend * a.x;

    const angle = d.angle + spin * (0.16 - d.account * 0.018);
    const r = stage * (0.24 + d.account * 0.13) * (d.lead ? 1 : 0.97 + d.dist * 0.06);
    const ex = Math.cos(angle) * r;
    const ey = Math.sin(angle) * r * FLAT;
    const x = mix(x1, cx + ex * cos - ey * sin, spread);
    const y = mix(y1, cy + ex * sin + ey * cos, spread);

    const depth = Math.sin(angle) * spread; // -1 far, 1 near
    // Keep the words readable: the scene fades out where the text stands
    const clear = x < textRight && y < textBottom ? 0.16 : 1;
    const alpha = clamp(t / 0.5) * (0.72 + depth * 0.28) * clear;
    const size = d.size * (1 + depth * 0.3);

    const paint = () => {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = d.gold ? '#D2AE5E' : '#B9C9E2';
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      const label = d.lead ? (spread > 0 ? clamp(spread * 2 - 1) : 1 - clamp(gather * 3)) : 0;
      if (label && clear === 1) labels.push(() => {
        ctx.globalAlpha = alpha * label;
        ctx.fillStyle = '#fff';
        ctx.font = `500 14px ${box.font}`;
        const wide = ctx.measureText(a.name).width + 11;
        const left = x + wide > w - 8 ? x - wide : x + 11;
        if (left < 8 || left + wide > w + 4) return; // no half names at the edge
        // A navy outline keeps the name readable over other dots
        ctx.strokeStyle = '#0F2140';
        ctx.lineWidth = 5;
        ctx.lineJoin = 'round';
        ctx.strokeText(a.name, left, y + 5);
        ctx.fillText(a.name, left, y + 5);
      });
    };
    if (depth > 0) front.push(paint);
    else paint();
  }

  // The logo grows out of the gathered accounts. 113 px is its circle in the 256 px file.
  const grow = out(clamp((t - GATHER - 0.75) / 0.7));
  if (grow > 0 && logo.complete && logo.naturalWidth) {
    const r = stage * 0.125 * grow;
    const s = r / 113;
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(logo, cx - 130 * s, cy - 128 * s, 256 * s, 256 * s);
    ctx.restore();
  }
  front.forEach((paint) => paint());
  labels.forEach((paint) => paint());
  ctx.globalAlpha = 1;
}

/**
 * Home hero. A 4.8 s opening (separate accounts, HELIOS brings them together,
 * headline), again every 5 minutes. The same dots stay as the moving background.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const clock = useRef({ start: -1e6, paused: false, played: 0 });
  // 'still' until the browser tells us: then no controls are offered
  const [mode, setMode] = useState<'still' | 'intro' | 'live' | 'paused'>('still');

  const begin = () => {
    const root = document.documentElement;
    root.removeAttribute('data-intro');
    void root.offsetWidth; // restarts the CSS animations on replay
    root.setAttribute('data-intro', 'play');
    Object.assign(clock.current, { start: performance.now(), paused: false });
    setMode('intro');
  };

  const finish = () => {
    document.documentElement.removeAttribute('data-intro');
    clock.current.start = -1e6;
    clock.current.played = Date.now();
    try {
      sessionStorage.setItem(INTRO_SEEN, String(clock.current.played));
    } catch {}
    setMode('live');
  };

  const pause = (paused: boolean) => {
    clock.current.paused = paused;
    setMode(paused ? 'paused' : 'live');
  };

  // Before paint, so the finished hero never flashes ahead of the opening
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    try {
      clock.current.played = Number(sessionStorage.getItem(INTRO_SEEN));
    } catch {}
    const seen = Date.now() - clock.current.played < INTRO_EVERY;
    if (seen) setMode('live');
    else begin();
    return () => root.removeAttribute('data-intro');
  }, []);

  useEffect(() => {
    if (mode !== 'intro') return;
    const left = END * 1000 - (performance.now() - clock.current.start);
    const timer = setTimeout(finish, Math.max(0, left));
    return () => clearTimeout(timer);
  }, [mode]);

  // Play again when due, but only while the hero is in view and nobody is about to use a button
  useEffect(() => {
    if (mode !== 'live') return;
    const timer = setInterval(() => {
      const area = section.current;
      if (!area || document.hidden || Date.now() - clock.current.played < INTRO_EVERY) return;
      if (area.getBoundingClientRect().bottom < window.innerHeight / 2) return;
      if (area.querySelector(':is(a, button):is(:hover, :focus-visible)')) return;
      begin();
    }, 1000);
    return () => clearInterval(timer);
  }, [mode]);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    const [area, place, words] = [section.current, stage.current, text.current];
    if (!el || !ctx || !area || !place || !words) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dots = makeDots();
    const logo = new Image();
    let box: Parameters<typeof draw>[1];
    let frame = 0;
    let last = 0;
    let spin = 0;
    let visible = true;

    const paint = () =>
      draw(ctx, box, dots, logo, (performance.now() - clock.current.start) / 1000, spin);

    const measure = () => {
      const s = area.getBoundingClientRect();
      const g = place.getBoundingClientRect();
      const x = words.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = s.width * dpr;
      el.height = s.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      box = {
        w: s.width,
        h: s.height,
        cx: g.left - s.left + g.width / 2,
        cy: g.top - s.top + g.height / 2,
        stage: g.width,
        stageH: g.height,
        textRight: x.right - s.left + 12,
        textBottom: x.bottom - s.top + 12,
        font: getComputedStyle(el).fontFamily,
      };
      paint();
    };

    const loop = (now: number) => {
      const step = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!clock.current.paused) {
        spin += step;
        paint();
      }
      frame = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (still || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(measure);
    resize.observe(area);
    resize.observe(words);
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    onScreen.observe(el);
    logo.onload = paint;
    measure();
    logo.src = '/assets/helios-ai-logo-256.png';
    run();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      logo.onload = null;
    };
  }, []);

  const caption =
    'pointer-events-none absolute inset-x-0 top-0 font-display text-[clamp(2.25rem,1.2rem+4.2vw,4.5rem)] font-bold leading-[1.02] tracking-tight';
  const control = 'min-h-[44px] font-medium underline-offset-4 hover:text-white hover:underline';

  return (
    <section ref={section} className="relative overflow-hidden bg-primary-700 text-white">
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div className="relative mx-auto flex min-h-[min(calc(100svh-72px),820px)] max-w-[1200px] flex-col px-4 sm:px-6 lg:px-8">
        <div className="absolute right-4 top-1 z-10 flex gap-5 text-[14px] text-white/75 sm:right-6 lg:right-8">
          {mode === 'intro' && (
            <button type="button" className={control} onClick={finish}>Skip intro</button>
          )}
          {(mode === 'live' || mode === 'paused') && (
            <>
              <button type="button" className={control} onClick={() => pause(mode === 'live')}>
                {mode === 'live' ? 'Pause background' : 'Play background'}
              </button>
              <button type="button" className={control} onClick={() => begin()}>Replay intro</button>
            </>
          )}
        </div>
        <div className="grid flex-1 items-center gap-8 pb-8 pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-12">
          <div ref={text} className="relative">
            <div aria-hidden="true">
              <p className={`${caption} ${css.caption} ${css.caption1}`}>Your money sits in many places</p>
              <p className={`${caption} ${css.caption} ${css.caption2}`}>HELIOS AI Labs brings it together</p>
            </div>
            <h1 className="text-[clamp(2.75rem,1.4rem+5.4vw,5.5rem)] font-bold leading-[0.98]">
              {siteConfig.tagline.split(' ').map((word, i) => (
                <span key={word}>
                  <span className={css.word} style={{ '--i': i } as CSSProperties}>{word}</span>{' '}
                </span>
              ))}
            </h1>
            <div className={css.after}>
              <p className="mt-7 max-w-[46ch] text-[18px] leading-relaxed text-white/80 sm:text-[20px]">
                HELIOS brings your Indian broker accounts and statements into one
                view, and tells you in plain language what changed and why.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={siteConfig.product.url} variant="primary" size="lg">
                  Open HELIOS
                </ButtonLink>
                <ButtonLink
                  href="/product"
                  variant="secondary"
                  size="lg"
                  className="border-white/30 bg-primary-700 text-white hover:bg-primary-600"
                >
                  See what it does
                </ButtonLink>
              </div>
            </div>
          </div>
          <div ref={stage} aria-hidden="true" className="h-[300px] lg:h-[500px]" />
        </div>
      </div>
    </section>
  );
}
