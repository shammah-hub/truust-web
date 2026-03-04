'use client';

import { useState, useEffect, useRef } from 'react';

function FAQItem({ q, a, bgCard, bgCard2, borderCol, textPrimary, textMuted }: {
  q: string; a: string; bgCard: string; bgCard2: string; borderCol: string; textPrimary: string; textMuted: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${open ? bgCard2 : bgCard} border ${borderCol} rounded-2xl overflow-hidden transition-all duration-300 ${open ? 'border-blue-500/25' : 'hover:border-blue-500/15'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-8 py-6 text-left"
      >
        <span className={`syne text-base font-bold ${textPrimary}`}>{q}</span>
        <span className={`text-xl transition-transform duration-300 ml-4 flex-shrink-0 ${open ? 'rotate-45 text-[#1A6BFF]' : 'text-[#1A6BFF]'}`}>+</span>
      </button>
      {open && (
        <div className="px-8 pb-6">
          <p className={`text-sm leading-relaxed font-light ${textMuted}`}>{a}</p>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [isLight, setIsLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX - 4 + 'px';
        cursorRef.current.style.top = e.clientY - 4 + 'px';
      }
    };
    document.addEventListener('mousemove', onMouseMove);
    const animateRing = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x - 18) * 0.12;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y - 18) * 0.12;
      if (cursorRingRef.current) {
        cursorRingRef.current.style.left = ringPos.current.x + 'px';
        cursorRingRef.current.style.top = ringPos.current.y + 'px';
      }
      rafRef.current = requestAnimationFrame(animateRing);
    };
    rafRef.current = requestAnimationFrame(animateRing);
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleWaitlist = () => {
    if (email && email.includes('@')) setSubmitted(true);
  };

  // Theme tokens
  const bg = isLight ? 'bg-[#F5F7FF]' : 'bg-[#080E1A]';
  const bgCard = isLight ? 'bg-white' : 'bg-[#0F1829]';
  const bgCard2 = isLight ? 'bg-[#EEF2FF]' : 'bg-[#162035]';
  const textPrimary = isLight ? 'text-[#0D1A33]' : 'text-[#E8EEFF]';
  const textMuted = isLight ? 'text-[#4A607A]' : 'text-[#7A90B8]';
  const textDim = isLight ? 'text-[#8FA3BF]' : 'text-[#4A607A]';
  const borderCol = isLight ? 'border-blue-200/50' : 'border-white/[0.06]';
  const navBg = scrolled
    ? isLight
      ? 'bg-white/90 backdrop-blur-xl border-b border-blue-100/80'
      : 'bg-[#080E1A]/85 backdrop-blur-xl border-b border-white/[0.06]'
    : '';

  return (
    <div className={`${bg} ${textPrimary} min-h-screen overflow-x-hidden transition-colors duration-500`}
      style={{ fontFamily: "'DM Sans', sans-serif", cursor: 'none' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@300;400;500&display=swap');
        * { cursor: none !important; }
        .syne { font-family: 'Syne', sans-serif; }
        .reveal { opacity: 0; transform: translateY(40px); transition: opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1); }
        @keyframes drift { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(30px,-20px) scale(1.05)} 66%{transform:translate(-20px,30px) scale(0.95)} }
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.6)} }
        @keyframes ring { 0%{opacity:0.6;transform:scale(0.8)} 100%{opacity:0;transform:scale(1.4)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        .afu { animation: fadeUp 0.8s ease both; }
        .afu1 { animation: fadeUp 0.8s 0.1s ease both; }
        .afu2 { animation: fadeUp 0.8s 0.2s ease both; }
        .afu3 { animation: fadeUp 0.8s 0.3s ease both; }
        .afu4 { animation: fadeUp 0.8s 0.4s ease both; }
        .drift { animation: drift 8s ease-in-out infinite; }
        .drift2 { animation: drift 8s -4s ease-in-out infinite; }
        .drift3 { animation: drift 8s -2s ease-in-out infinite; }
        .r1 { animation: ring 3s ease-out infinite; }
        .r2 { animation: ring 3s 0.5s ease-out infinite; }
        .r3 { animation: ring 3s 1s ease-out infinite; }
        .badge-dot { animation: pulse 2s ease infinite; }
      `}</style>

      {/* Cursor */}
      <div ref={cursorRef} className="fixed w-2 h-2 bg-[#1A6BFF] rounded-full pointer-events-none z-[9999] transition-transform duration-100"
        style={{ mixBlendMode: isLight ? 'multiply' : 'screen' }} />
      <div ref={cursorRingRef} className="fixed w-9 h-9 border border-blue-500/40 rounded-full pointer-events-none z-[9998] transition-all duration-150" />

      {/* NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-16 py-5 transition-all duration-400 ${navBg}`}>
        <a href="#" className={`syne font-extrabold text-2xl tracking-tight ${textPrimary}`}>
          Truu<span className="text-[#1A6BFF]">st</span>
        </a>
        <ul className="hidden md:flex gap-10 list-none m-0 p-0">
          {[['How it works', '#how'], ['Features', '#features'], ['Why Truust', '#why']].map(([label, href], i) => (
            <li key={i}><a href={href} className={`${textMuted} hover:text-[#1A6BFF] text-sm transition-colors duration-200 no-underline`}>{label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <button onClick={() => setIsLight(!isLight)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm border transition-all duration-300 ${
              isLight ? 'bg-blue-50 border-blue-200 text-[#1A6BFF]' : 'bg-[#162035] border-white/10 text-[#7A90B8]'
            }`}>
            <span>{isLight ? '🌙' : '☀️'}</span>
            <span className="hidden sm:inline">{isLight ? 'Dark' : 'Light'}</span>
          </button>
          <a href="#waitlist"
            className="bg-[#1A6BFF] hover:bg-[#4D8FFF] text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 no-underline">
            Join Waitlist
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6 md:px-16 pt-32 pb-20">
        <div className={`absolute inset-0 ${bg}`} />
        <div className="drift absolute w-[600px] h-[600px] -top-48 -right-24 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(26,107,255,0.18) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="drift2 absolute w-96 h-96 -bottom-24 -left-24 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(77,143,255,0.12) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="drift3 absolute w-72 h-72 rounded-full"
          style={{ top: '40%', left: '30%', background: 'radial-gradient(circle, rgba(26,107,255,0.08) 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(26,107,255,${isLight ? '0.06' : '0.04'}) 1px, transparent 1px), linear-gradient(90deg, rgba(26,107,255,${isLight ? '0.06' : '0.04'}) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse at center, black 0%, transparent 70%)',
          }} />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="afu inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full text-xs text-blue-400 font-semibold tracking-widest uppercase mb-8">
            <span className="badge-dot w-1.5 h-1.5 bg-[#1A6BFF] rounded-full" />
            Now in Beta — Nigeria&apos;s Safest Marketplace
          </div>
          <h1 className={`afu1 syne font-extrabold leading-none mb-6 ${textPrimary}`}
            style={{ fontSize: 'clamp(52px, 7vw, 88px)', letterSpacing: '-3px' }}>
            Trade with<br />
            <span className="text-[#1A6BFF]">confidence.</span><br />
            <span style={{ color: 'transparent', WebkitTextStroke: `1px rgba(26,107,255,${isLight ? '0.4' : '0.5'})` }}>Zero risk.</span>
          </h1>
          <p className={`afu2 text-lg leading-relaxed font-light max-w-lg mx-auto mb-12 ${textMuted}`}>
            Truust holds your money safely in escrow until you receive exactly what you paid for. Buy and sell anything — no fear, no fraud.
          </p>
          <div className="afu3 flex gap-4 justify-center flex-wrap">
            <a href="#waitlist"
              className="inline-flex items-center gap-2 bg-[#1A6BFF] hover:bg-[#4D8FFF] text-white px-9 py-4 rounded-full text-[15px] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-blue-500/40 no-underline">
              Get Early Access
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#how"
              className={`inline-flex items-center gap-2 border ${borderCol} px-7 py-4 rounded-full text-[15px] transition-all duration-200 hover:border-blue-400/40 ${textMuted} hover:text-[#1A6BFF] no-underline`}>
              See how it works
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 9l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
          <div className={`afu4 flex gap-16 justify-center mt-20 pt-14 border-t ${borderCol} flex-wrap`}>
            {[['₦0', '.', 'Fraud on platform'], ['100', '%', 'Buyer protection'], ['24', 'h', 'Dispute resolution']].map(([num, suffix, label], i) => (
              <div key={i} className="text-center">
                <div className={`syne text-4xl font-bold tracking-tight ${textPrimary}`}>
                  {num}<span className="text-[#1A6BFF]">{suffix}</span>
                </div>
                <div className={`text-xs mt-1 tracking-wide ${textDim}`}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className={`py-28 px-6 md:px-16 relative ${bgCard} transition-colors duration-500`}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #1A6BFF, transparent)' }} />
        <div className="max-w-6xl mx-auto">
          <div className="reveal grid md:grid-cols-2 gap-16 items-end mb-20">
            <div>
              <div className="flex items-center gap-2 text-[#1A6BFF] text-xs font-semibold tracking-[2px] uppercase mb-5">
                <span className="w-5 h-px bg-[#1A6BFF]" /> The Process
              </div>
              <h2 className={`syne font-bold tracking-[-2px] leading-tight ${textPrimary}`} style={{ fontSize: 'clamp(36px,4vw,52px)' }}>
                Simple.<br /><span className={textDim}>Secure.</span> Done.
              </h2>
            </div>
            <p className={`${textMuted} text-base leading-relaxed font-light`}>
              Every Truust transaction follows four protected steps. Your money never moves until you&apos;re completely satisfied — that&apos;s our promise.
            </p>
          </div>
          <div className="reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden"
            style={{ background: isLight ? 'rgba(26,107,255,0.1)' : 'rgba(255,255,255,0.06)' }}>
            {[
              { num: '01', icon: '🛍️', title: 'List or Find', desc: 'Sellers list items with photos and price. Buyers browse a curated marketplace of verified listings.' },
              { num: '02', icon: '🔐', title: 'Lock Funds', desc: 'Buyer pays into Truust escrow. Funds are secured — the seller is notified to ship.' },
              { num: '03', icon: '📦', title: 'Ship & Track', desc: 'Seller ships the item and marks it delivered. Buyer confirms receipt in the app.' },
              { num: '04', icon: '✅', title: 'Release Payment', desc: "Happy with your item? Release funds instantly. Not happy? Open a dispute." },
            ].map((step, i) => (
              <div key={i} className={`${bgCard} hover:${bgCard2} p-10 relative transition-colors duration-300 group`}>
                <div className={`syne text-6xl font-extrabold tracking-[-3px] mb-6 ${isLight ? 'text-blue-100' : 'text-blue-500/[0.08]'}`}>{step.num}</div>
                <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-2xl mb-5">{step.icon}</div>
                <h3 className={`syne text-lg font-bold mb-3 ${textPrimary}`}>{step.title}</h3>
                <p className={`text-sm leading-relaxed ${textMuted}`}>{step.desc}</p>
                {i < 3 && <div className="absolute top-10 -right-3 w-6 h-6 bg-[#1A6BFF] rounded-full items-center justify-center text-white text-xs z-10 hidden lg:flex">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className={`py-28 px-6 md:px-16 ${bg} transition-colors duration-500`}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-20">
            <div className="flex items-center justify-center gap-2 text-[#1A6BFF] text-xs font-semibold tracking-[2px] uppercase mb-5">
              <span className="w-5 h-px bg-[#1A6BFF]" /> Platform Features
            </div>
            <h2 className={`syne font-bold tracking-[-2px] ${textPrimary}`} style={{ fontSize: 'clamp(36px,4vw,52px)' }}>
              Everything you need.<br /><span className={textDim}>Nothing you don&apos;t.</span>
            </h2>
            <p className={`${textMuted} mt-4 text-lg font-light max-w-lg mx-auto`}>
              Built for Nigerian buyers and sellers who deserve better than a handshake and a prayer.
            </p>
          </div>
          <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Escrow hero card */}
            <div className={`md:row-span-2 ${bgCard} border ${borderCol} rounded-3xl p-10 flex flex-col justify-end relative overflow-hidden min-h-[480px] hover:border-blue-500/30 hover:-translate-y-1 transition-all duration-400`}>
              <div className="absolute top-0 left-0 right-0 h-[55%] flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, rgba(26,107,255,0.15), rgba(26,107,255,0.03))' }}>
                <div className="relative w-48 h-40">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className={`r${i + 1} absolute rounded-full border border-blue-500/30`}
                      style={{ width: `${60 + i * 40}px`, height: `${60 + i * 40}px`, top: `${50 - i * 20}px`, left: `${70 - i * 20}px` }} />
                  ))}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl z-10">🔒</div>
                </div>
              </div>
              <div className="relative z-10">
                <span className="inline-block bg-blue-500/10 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full mb-4 tracking-wide">Core Feature</span>
                <h3 className={`syne text-xl font-bold mb-3 ${textPrimary}`}>Escrow Protection</h3>
                <p className={`text-sm leading-relaxed ${textMuted}`}>Your funds are held in a secure escrow account — completely inaccessible to the seller until you confirm delivery.</p>
              </div>
            </div>
            {[
              { icon: '💬', title: 'In-App Chat', desc: 'Negotiate and communicate with buyers or sellers directly. No need to share personal contacts.' },
              { icon: '⚡', title: 'Instant Wallet', desc: 'Top up from any Nigerian bank in seconds. Withdraw earnings straight to your account anytime.' },
              { icon: '🛡️', title: 'Dispute Resolution', desc: 'Our team reviews and makes a fair ruling within 24 hours. Funds held until resolved.' },
              { icon: '🔔', title: 'Real-time Alerts', desc: 'Get notified on every step — payment locked, item shipped, funds released. Always in the loop.' },
            ].map((f, i) => (
              <div key={i} className={`${bgCard} border ${borderCol} rounded-3xl p-10 hover:border-blue-500/25 hover:-translate-y-1 transition-all duration-400`}>
                <div className="text-3xl mb-5">{f.icon}</div>
                <h3 className={`syne text-xl font-bold mb-3 ${textPrimary}`}>{f.title}</h3>
                <p className={`text-sm leading-relaxed ${textMuted}`}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY TRUUST */}
      <section id="why" className={`py-28 px-6 md:px-16 ${bgCard2} relative transition-colors duration-500`}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #1A6BFF, transparent)' }} />
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <div className="reveal">
            <div className="flex items-center gap-2 text-[#1A6BFF] text-xs font-semibold tracking-[2px] uppercase mb-5">
              <span className="w-5 h-px bg-[#1A6BFF]" /> Why Truust
            </div>
            <h2 className={`syne font-bold tracking-[-2px] leading-tight mb-6 ${textPrimary}`} style={{ fontSize: 'clamp(36px,4vw,52px)' }}>
              Built for<br />Nigerian<br /><span className={textDim}>realities.</span>
            </h2>
            <p className={`${textMuted} text-base leading-relaxed font-light mb-10`}>
              We know what it&apos;s like to send money and receive nothing. Or ship an item and never get paid. Truust was built to end that.
            </p>
            <div className="flex flex-col gap-4">
              {[
                { icon: '🏦', title: 'Regulated & Secure', desc: 'All funds processed through licensed Nigerian payment providers. Your money is always safe.' },
                { icon: '🤝', title: 'Neutral Third Party', desc: 'Truust holds funds impartially. We have no incentive to side with buyer or seller — only fairness.' },
                { icon: '📱', title: 'Built for Mobile', desc: 'Designed first for smartphones — the way Nigerians actually shop and sell every day.' },
              ].map((t, i) => (
                <div key={i} className={`flex gap-5 items-start p-6 ${bgCard} border ${borderCol} rounded-2xl hover:border-blue-500/20 transition-all duration-300`}>
                  <div className="w-11 h-11 min-w-[44px] bg-blue-500/10 rounded-xl flex items-center justify-center text-xl">{t.icon}</div>
                  <div>
                    <h4 className={`syne text-sm font-bold mb-1 ${textPrimary}`}>{t.title}</h4>
                    <p className={`text-xs leading-relaxed ${textMuted}`}>{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Phone mockup */}
          <div className="reveal flex justify-center">
            <div className="w-72">
              <div className={`${bgCard2} border border-blue-500/20 rounded-[44px] p-4 shadow-[0_60px_120px_rgba(0,0,0,0.4)]`}>
                <div className={`${isLight ? 'bg-[#f0f4ff]' : 'bg-[#080E1A]'} rounded-[32px] p-7 min-h-[540px] relative overflow-hidden transition-colors duration-500`}>
                  <div className={`w-20 h-5 ${bgCard2} rounded-full mx-auto mb-6`} />
                  <div className="text-center mb-8">
                    <div className={`text-xs ${textDim} tracking-widest uppercase`}>Wallet Balance</div>
                    <div className={`syne text-4xl font-extrabold tracking-[-2px] mt-2 mb-1 ${textPrimary}`}>₦47,500</div>
                    <div className="text-xs text-green-400">↑ +₦12,000 this week</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mb-7">
                    {[{ icon: '➕', label: 'Add Money' }, { icon: '💸', label: 'Withdraw' }].map((a, i) => (
                      <div key={i} className="bg-blue-500/10 border border-blue-500/15 rounded-2xl p-4 text-center">
                        <div className="text-xl mb-1">{a.icon}</div>
                        <div className={`text-xs ${textMuted}`}>{a.label}</div>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className={`text-xs ${textDim} tracking-widest uppercase mb-3`}>Recent Activity</div>
                    {[
                      { icon: '📦', name: 'iPhone 13 Pro', date: 'Escrow released', amount: '+₦185,000', credit: true },
                      { icon: '🔒', name: 'Nike Sneakers', date: 'Locked in escrow', amount: '−₦32,000', credit: false },
                      { icon: '✅', name: 'MacBook Air', date: 'Trade complete', amount: '+₦420,000', credit: true },
                    ].map((tx, i) => (
                      <div key={i} className={`flex items-center justify-between py-3 border-b ${borderCol} last:border-0`}>
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-blue-500/15 rounded-xl flex items-center justify-center text-base">{tx.icon}</div>
                          <div>
                            <div className={`text-xs font-medium ${textPrimary}`}>{tx.name}</div>
                            <div className={`text-xs ${textDim}`}>{tx.date}</div>
                          </div>
                        </div>
                        <div className={`text-xs font-semibold ${tx.credit ? 'text-green-400' : textMuted}`}>{tx.amount}</div>
                      </div>
                    ))}
                  </div>
                  <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(26,107,255,0.3), transparent 70%)', filter: 'blur(40px)' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className={`py-28 px-6 md:px-16 ${bg} transition-colors duration-500`}>
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-20">
            <div className="flex items-center justify-center gap-2 text-[#1A6BFF] text-xs font-semibold tracking-[2px] uppercase mb-5">
              <span className="w-5 h-px bg-[#1A6BFF]" /> What People Say
            </div>
            <h2 className={`syne font-bold tracking-[-2px] ${textPrimary}`} style={{ fontSize: 'clamp(36px,4vw,52px)' }}>
              Real people.<br /><span className={textDim}>Real trades.</span>
            </h2>
          </div>

          {/* Large featured testimonial */}
          <div className={`reveal ${bgCard} border ${borderCol} rounded-3xl p-10 md:p-14 mb-4 relative overflow-hidden hover:border-blue-500/20 transition-all duration-400`}>
            <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(26,107,255,0.07), transparent 70%)' }} />
            <div className="text-5xl text-[#1A6BFF] font-serif leading-none mb-6 opacity-40">"</div>
            <p className={`text-xl md:text-2xl font-light leading-relaxed max-w-3xl mb-8 ${textPrimary}`}>
              I sold my MacBook to someone I&apos;d never met. Normally I&apos;d never do that — too many people have been scammed. But with Truust, the money was locked before I even shipped. Got paid the same day he confirmed delivery. This is how online trading should work in Nigeria.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-xl">👨🏾</div>
              <div>
                <div className={`font-semibold text-sm ${textPrimary}`}>Chukwuemeka A.</div>
                <div className={`text-xs ${textDim}`}>Lagos, Nigeria · Sold a MacBook Pro for ₦420,000</div>
              </div>
              <div className="ml-auto flex gap-1">
                {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400 text-sm">★</span>)}
              </div>
            </div>
          </div>

          {/* 3-column testimonials */}
          <div className="reveal grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                avatar: '👩🏾',
                name: 'Fatima B.',
                location: 'Abuja',
                trade: 'Bought iPhone 13 Pro',
                stars: 5,
                text: "Sent ₦185k to a stranger on the internet and actually got the phone. I was so nervous but Truust held my money the entire time. The seller couldn't touch it until I confirmed. Absolutely brilliant."
              },
              {
                avatar: '👦🏿',
                name: 'Tunde O.',
                location: 'Port Harcourt',
                trade: 'Sold vintage sneakers',
                stars: 5,
                text: "As a seller, I was worried buyers would claim they didn't receive items. The chat feature keeps everything documented. Dispute was resolved in less than 24 hours in my favour."
              },
              {
                avatar: '👩🏽',
                name: 'Adaeze M.',
                location: 'Enugu',
                trade: 'Bought designer bag',
                stars: 5,
                text: "Finally a platform that understands Nigerian buyers. No more sending money and praying. Truust is what Jiji and Facebook Marketplace should have been from day one."
              },
            ].map((t, i) => (
              <div key={i} className={`${bgCard} border ${borderCol} rounded-3xl p-8 hover:border-blue-500/20 hover:-translate-y-1 transition-all duration-400`}>
                <div className="flex gap-1 mb-6">
                  {[...Array(t.stars)].map((_, j) => <span key={j} className="text-yellow-400 text-xs">★</span>)}
                </div>
                <p className={`text-sm leading-relaxed mb-8 font-light ${textMuted}`}>&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/15 flex items-center justify-center text-lg">{t.avatar}</div>
                  <div>
                    <div className={`text-sm font-semibold ${textPrimary}`}>{t.name}</div>
                    <div className={`text-xs ${textDim}`}>{t.location} · {t.trade}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`py-28 px-6 md:px-16 ${bgCard} relative transition-colors duration-500`}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #1A6BFF, transparent)' }} />
        <div className="max-w-3xl mx-auto">
          <div className="reveal text-center mb-16">
            <div className="flex items-center justify-center gap-2 text-[#1A6BFF] text-xs font-semibold tracking-[2px] uppercase mb-5">
              <span className="w-5 h-px bg-[#1A6BFF]" /> FAQ
            </div>
            <h2 className={`syne font-bold tracking-[-2px] ${textPrimary}`} style={{ fontSize: 'clamp(36px,4vw,52px)' }}>
              Got questions?<br /><span className={textDim}>We&apos;ve got answers.</span>
            </h2>
          </div>
          <div className="reveal flex flex-col gap-3">
            {[
              {
                q: 'How does Truust protect my money?',
                a: 'When you buy something, your payment goes into a secure escrow account — not directly to the seller. The seller only receives the money after you confirm that you received the item in good condition. If something goes wrong, you can open a dispute and we hold the funds while we investigate.'
              },
              {
                q: 'What happens if I receive the wrong item or nothing at all?',
                a: "Don't confirm delivery. Open a dispute directly from the chat. Our team will review the conversation history, delivery evidence, and any photos shared. We aim to resolve all disputes within 24 hours and will refund you if the seller is at fault."
              },
              {
                q: 'How do I add money to my Truust wallet?',
                a: 'Tap "Add Money" in your wallet. We\'ll generate a unique virtual bank account number for you. Transfer any amount from any Nigerian bank — GTB, Access, Zenith, Kuda, OPay, Palmpay, all of them work. Your balance updates automatically once the transfer is confirmed.'
              },
              {
                q: 'How long does it take to withdraw to my bank account?',
                a: 'Withdrawals are processed within minutes for most Nigerian banks. At most, it takes a few hours. We use regulated Nigerian payment infrastructure to ensure your money moves safely and quickly.'
              },
              {
                q: 'Is Truust free to use?',
                a: 'Creating an account and browsing listings is completely free. We charge a small transaction fee (1.5%, capped at ₦1,000) only when a trade is completed successfully. No hidden charges, no subscription fees.'
              },
              {
                q: 'What can I buy and sell on Truust?',
                a: 'Almost anything — phones, laptops, fashion, sneakers, accessories, gadgets, cars, and more. As long as it\'s legal and can be shipped or handed over in Nigeria, you can trade it on Truust.'
              },
            ].map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} bgCard={bgCard} bgCard2={bgCard2} borderCol={borderCol} textPrimary={textPrimary} textMuted={textMuted} />
            ))}
          </div>
        </div>
      </section>

      {/* WAITLIST */}
      <section id="waitlist" className={`py-28 px-6 text-center relative overflow-hidden ${bg} transition-colors duration-500`}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(26,107,255,0.07) 0%, transparent 70%)' }} />
        <div className="reveal relative max-w-xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-[#1A6BFF] text-xs font-semibold tracking-[2px] uppercase mb-6">
            <span className="w-5 h-px bg-[#1A6BFF]" /> Early Access
          </div>
          <h2 className={`syne font-bold tracking-[-2px] mb-4 ${textPrimary}`} style={{ fontSize: 'clamp(40px,5vw,60px)' }}>
            Be first.<br /><span className="text-[#1A6BFF]">Trade safe.</span>
          </h2>
          <p className={`${textMuted} text-lg font-light mb-12`}>
            Join thousands of Nigerians waiting for a marketplace they can finally trust.
          </p>
          <div className={`flex ${bgCard} border border-blue-500/20 rounded-full p-1.5 max-w-md mx-auto mb-4`}>
            <input
              type="email"
              className="flex-1 bg-transparent outline-none px-5 py-3 text-sm"
              style={{ color: isLight ? '#0D1A33' : '#E8EEFF' }}
              placeholder={submitted ? 'Thank you! 🎉' : 'Enter your email address'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={submitted}
            />
            <button onClick={handleWaitlist}
              className="px-7 py-3 rounded-full text-white text-sm font-medium transition-all duration-200 whitespace-nowrap"
              style={{ background: submitted ? '#16a34a' : '#1A6BFF' }}>
              {submitted ? "🎉 You're on the list!" : 'Get Early Access'}
            </button>
          </div>
          <p className={`text-xs ${textDim}`}>🔒 No spam. We&apos;ll only email you when we launch.</p>
          <div className="flex justify-center gap-4 mt-12 flex-wrap">
            {[['𝕏', 'Twitter / X'], ['📸', 'Instagram']].map(([icon, label], i) => (
              <a key={i} href="#"
                className={`flex items-center gap-2 px-5 py-2.5 ${bgCard} border ${borderCol} rounded-full text-sm ${textMuted} hover:text-[#1A6BFF] hover:border-blue-400/30 transition-all duration-200 no-underline`}>
                <span>{icon}</span>{label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`pt-16 pb-10 px-6 md:px-16 border-t ${borderCol} transition-colors duration-500`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-14">
            <div className="max-w-xs">
              <a href="#" className={`syne font-extrabold text-2xl tracking-tight block mb-3 ${textPrimary} no-underline`}>
                Truu<span className="text-[#1A6BFF]">st</span>
              </a>
              <p className={`text-sm leading-relaxed ${textDim}`}>Nigeria&apos;s safest peer-to-peer escrow marketplace. Trade anything with complete confidence.</p>
            </div>
            <div className="flex gap-16 flex-wrap">
              {[
                { title: 'Product', links: ['How it works', 'Features', 'Pricing', 'Download App'] },
                { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
                { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Escrow Policy'] },
              ].map((col, i) => (
                <div key={i}>
                  <h5 className={`syne text-xs font-bold tracking-widest uppercase mb-5 ${textPrimary}`}>{col.title}</h5>
                  {col.links.map((link, j) => (
                    <a key={j} href="#" className={`block text-sm mb-3 ${textDim} hover:text-[#1A6BFF] transition-colors duration-200 no-underline`}>{link}</a>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className={`flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t ${borderCol}`}>
            <p className={`text-xs ${textDim}`}>© 2026 Truust. A product of Shamkez Global Services Ltd.</p>
            <div className="flex gap-6">
              {['Privacy', 'Terms', 'Support'].map((l, i) => (
                <a key={i} href="#" className={`text-xs ${textDim} hover:text-[#1A6BFF] transition-colors duration-200 no-underline`}>{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}