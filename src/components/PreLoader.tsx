"use client";

const LOADER_STYLES = `
  @keyframes ld-sweep-up {
    0%   { transform: translateY(0);     opacity: 1; }
    100% { transform: translateY(-100%); opacity: 0; }
  }
  @keyframes ld-film-left {
    from { transform: translateX(0);    }
    to   { transform: translateX(-50%); }
  }
  @keyframes ld-film-right {
    from { transform: translateX(-50%); }
    to   { transform: translateX(0);    }
  }
  @keyframes ld-clap-in {
    0%   { opacity: 0; transform: scale(0.6)  translateY(16px); }
    65%  { opacity: 1; transform: scale(1.05) translateY(-4px); }
    100% { opacity: 1; transform: scale(1)    translateY(0);    }
  }
  @keyframes ld-flap-clap {
    0%   { transform: rotate(0deg);   }
    45%  { transform: rotate(-32deg); }
    55%  { transform: rotate(-32deg); }
    100% { transform: rotate(0deg);   }
  }
  @keyframes ld-wave-pulse {
    from { transform: scaleY(0.2); opacity: 0.4; }
    to   { transform: scaleY(1);   opacity: 1;   }
  }
  @keyframes ld-wave-in {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0);    }
  }
  @keyframes ld-brand-in {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0);    }
  }
  @keyframes ld-tagline-in {
    from { opacity: 0;    transform: translateY(8px); }
    to   { opacity: 0.55; transform: translateY(0);   }
  }
  @keyframes ld-tl-fill {
    from { width: 0%;   }
    to   { width: 100%; }
  }
  @keyframes ld-glow-pulse {
    0%,100% { opacity: 0.5; transform: translate(-50%,-50%) scale(1);    }
    50%     { opacity: 0.8; transform: translate(-50%,-50%) scale(1.08); }
  }
  @keyframes ld-scan {
    0%   { top: 34px;              opacity: 0;   }
    5%   { opacity: 1;                           }
    94%  { opacity: 0.65;                        }
    100% { top: calc(100% - 34px); opacity: 0;   }
  }

  /* Overlay */
  .ld-overlay {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: #0A0E17;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .ld-overlay.ld-exit {
    animation: ld-sweep-up 0.85s cubic-bezier(0.76,0,0.24,1) forwards;
  }

  /* Film strip wrapper — pinned full-width, clips overflow */
  .ld-film-wrap {
    position: absolute;
    left: 0; right: 0;
    height: 34px;
    background: #0D1220;
    overflow: hidden;
  }
  .ld-film-wrap.ld-film-top {
    top: 0;
    border-bottom: 1px solid rgba(47,111,237,0.22);
  }
  .ld-film-wrap.ld-film-bottom {
    bottom: 0;
    border-top: 1px solid rgba(47,111,237,0.22);
  }

  /* Inner scrolling track — doubled for seamless loop */
  .ld-film-track {
    display: flex;
    align-items: center;
    gap: 14px;
    padding-inline: 7px;
    width: max-content;
    height: 100%;
  }
  .ld-film-top .ld-film-track {
    animation: ld-film-left 8s linear infinite;
  }
  .ld-film-bottom .ld-film-track {
    animation: ld-film-right 8s linear infinite;
  }
  .ld-film-hole {
    flex-shrink: 0;
    width: 18px;
    height: 14px;
    border-radius: 3px;
    border: 1.5px solid rgba(47,111,237,0.32);
    background: rgba(47,111,237,0.07);
  }

  /* Glow */
  .ld-glow {
    position: absolute;
    top: 50%; left: 50%;
    width: 340px; height: 260px;
    background: radial-gradient(ellipse, rgba(47,111,237,0.13) 0%, transparent 68%);
    pointer-events: none;
    animation: ld-glow-pulse 3.5s ease-in-out infinite;
  }

  /* Scan line */
  .ld-scanline {
    position: absolute;
    left: 0; right: 0;
    height: 2px;
    background: linear-gradient(
      90deg,
      transparent 0%,
      rgba(47,111,237,0.45) 35%,
      rgba(91,124,237,0.65) 50%,
      rgba(47,111,237,0.45) 65%,
      transparent 100%
    );
    pointer-events: none;
    animation: ld-scan 3s cubic-bezier(0.4,0,0.6,1) 0.6s infinite;
  }

  /* Stage */
  .ld-stage {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  /* Clapperboard */
  .ld-clapper {
    width: 100px; height: 88px;
    position: relative;
    animation: ld-clap-in 0.7s cubic-bezier(0.34,1.56,0.64,1) 0.35s both;
    filter: drop-shadow(0 8px 28px rgba(47,111,237,0.28));
  }
  .ld-clapper-flap {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 26px;
    background: #0D1220;
    border: 1.5px solid rgba(47,111,237,0.6);
    border-radius: 5px 5px 0 0;
    overflow: hidden;
    transform-origin: left center;
    animation: ld-flap-clap 0.25s ease-in-out 1.6s 1 forwards;
  }
  .ld-clapper-flap-stripes {
    position: absolute; inset: 0;
    background: repeating-linear-gradient(
      90deg,
      rgba(47,111,237,0.45) 0px, rgba(47,111,237,0.45) 14px,
      transparent 14px, transparent 28px
    );
  }
  .ld-clapper-body {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 66px;
    background: #1A2035;
    border: 1.5px solid rgba(47,111,237,0.45);
    border-top: none;
    border-radius: 0 0 7px 7px;
    overflow: hidden;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding-bottom: 10px;
  }
  .ld-clapper-body-stripes {
    position: absolute; inset: 0;
    background: repeating-linear-gradient(
      90deg,
      transparent 0px, transparent 14px,
      rgba(47,111,237,0.07) 14px, rgba(47,111,237,0.07) 28px
    );
  }
  .ld-clapper-label {
    position: relative; z-index: 1;
    font-size: 10px; font-weight: 600;
    letter-spacing: 0.22em;
    color: #8B96A8;
    text-transform: uppercase;
    font-family: system-ui, sans-serif;
  }

  /* Waveform */
  .ld-waveform {
    display: flex; align-items: center; gap: 3px;
    margin-top: 20px; height: 32px;
    opacity: 0;
    animation: ld-wave-in 0.5s ease 0.9s forwards;
  }
  .ld-wave-bar {
    width: 3px; border-radius: 2px;
    background: linear-gradient(180deg, #7B94F3 0%, #2F6FED 100%);
    transform-origin: center;
    animation: ld-wave-pulse 600ms ease-in-out infinite alternate;
  }

  /* Brand */
  .ld-brand {
    margin: 18px 0 0;
    font-size: 1.55rem; font-weight: 600;
    letter-spacing: 0.28em;
    color: #F5F7FA;
    text-transform: lowercase;
    white-space: nowrap;
    opacity: 0;
    animation: ld-brand-in 0.7s cubic-bezier(0.16,1,0.3,1) 1.05s forwards;
  }
  .ld-tagline {
    margin: 6px 0 0;
    font-size: 0.67rem; font-weight: 500;
    letter-spacing: 0.22em;
    color: #8B96A8;
    text-transform: uppercase;
    white-space: nowrap;
    opacity: 0;
    animation: ld-tagline-in 0.7s cubic-bezier(0.16,1,0.3,1) 1.25s forwards;
  }

  /* Timeline */
  .ld-timeline {
    position: absolute;
    bottom: 54px; left: 50%;
    transform: translateX(-50%);
    width: 224px;
  }
  .ld-tl-track {
    height: 3px;
    background: rgba(255,255,255,0.08);
    border-radius: 99px;
    position: relative;
    overflow: visible;
  }
  .ld-tl-fill {
    position: absolute;
    left: 0; top: 0;
    height: 100%; width: 0%;
    background: linear-gradient(90deg, #2F6FED 0%, #5B7CED 55%, #7B94F3 100%);
    border-radius: 99px;
    box-shadow: 0 0 8px rgba(47,111,237,0.5);
    animation: ld-tl-fill 2.4s cubic-bezier(0.4,0,0.2,1) 0.5s forwards;
  }
  .ld-playhead {
    position: absolute;
    right: -1px; top: -7px;
    width: 3px; height: 17px;
    background: #fff; border-radius: 2px;
    box-shadow: 0 0 6px rgba(255,255,255,0.6);
  }
  .ld-tl-ticks {
    display: flex; justify-content: space-between;
    margin-top: 6px; padding: 0 1px;
  }
  .ld-tl-tick {
    width: 1px; height: 4px;
    background: rgba(255,255,255,0.15);
    border-radius: 1px;
  }

  @media (max-width: 768px) {
    .ld-brand   { font-size: 1.3rem; letter-spacing: 0.22em; }
    .ld-clapper { width: 88px; height: 78px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .ld-overlay { display: none; }
  }
`;

/* 40 holes × 2 = seamless doubled track */
const HOLES = Array.from({ length: 40 });

const waveBars = [
    { h: 10, dur: 550, delay: 0 },
    { h: 18, dur: 700, delay: 80 },
    { h: 24, dur: 500, delay: 40 },
    { h: 14, dur: 650, delay: 120 },
    { h: 20, dur: 600, delay: 60 },
    { h: 28, dur: 450, delay: 100 },
    { h: 16, dur: 720, delay: 20 },
    { h: 22, dur: 580, delay: 140 },
    { h: 12, dur: 620, delay: 50 },
    { h: 20, dur: 500, delay: 110 },
    { h: 26, dur: 680, delay: 70 },
    { h: 14, dur: 540, delay: 130 },
    { h: 20, dur: 480, delay: 30 },
    { h: 16, dur: 660, delay: 90 },
];

interface PreLoaderProps {
    visible: boolean;
    exit: boolean;
}

export default function PreLoader({ visible, exit }: PreLoaderProps) {
    if (!visible) return null;

    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: LOADER_STYLES }} />

            <div className={`ld-overlay${exit ? " ld-exit" : ""}`}>

                {/* Film strip top — wrapper clips, inner track scrolls */}
                <div className="ld-film-wrap ld-film-top">
                    <div className="ld-film-track">
                        {/* doubled for seamless infinite scroll */}
                        {HOLES.map((_, i) => <div key={`t1-${i}`} className="ld-film-hole" />)}
                        {HOLES.map((_, i) => <div key={`t2-${i}`} className="ld-film-hole" />)}
                    </div>
                </div>

                {/* Film strip bottom */}
                <div className="ld-film-wrap ld-film-bottom">
                    <div className="ld-film-track">
                        {HOLES.map((_, i) => <div key={`b1-${i}`} className="ld-film-hole" />)}
                        {HOLES.map((_, i) => <div key={`b2-${i}`} className="ld-film-hole" />)}
                    </div>
                </div>

                <div className="ld-glow" />
                <div className="ld-scanline" />

                {/* Center stage */}
                <div className="ld-stage">
                    <div className="ld-clapper">
                        <div className="ld-clapper-flap">
                            <div className="ld-clapper-flap-stripes" />
                        </div>
                        <div className="ld-clapper-body">
                            <div className="ld-clapper-body-stripes" />
                            <span className="ld-clapper-label">scene 01</span>
                        </div>
                    </div>

                    <div className="ld-waveform">
                        {waveBars.map((b, i) => (
                            <div
                                key={i}
                                className="ld-wave-bar"
                                style={{
                                    height: `${b.h}px`,
                                    animationDuration: `${b.dur}ms`,
                                    animationDelay: `${b.delay}ms`,
                                }}
                            />
                        ))}
                    </div>

                    <p className="ld-brand">editron</p>
                    <p className="ld-tagline">Video &amp; Marketing Agency</p>
                </div>

                {/* Timeline scrubber */}
                <div className="ld-timeline">
                    <div className="ld-tl-track">
                        <div className="ld-tl-fill">
                            <div className="ld-playhead" />
                        </div>
                    </div>
                    <div className="ld-tl-ticks">
                        {Array.from({ length: 13 }).map((_, i) => (
                            <div key={i} className="ld-tl-tick" />
                        ))}
                    </div>
                </div>

            </div>
        </>
    );
}