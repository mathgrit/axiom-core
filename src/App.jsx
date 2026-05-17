import React, { useState, useEffect, useRef } from 'react';

// =======================================================================
// IMPORT KOMPONEN DARI FOLDER COMPONENTS
// =======================================================================
import ModulKelas5 from './modules/kelas5/ModulKelas5';
import ModulKelas6 from './modules/kelas6/ModulKelas6';
import ModulKelas7 from './modules/kelas7/ModulKelas7';
import ModulKelas8 from './modules/kelas8/ModulKelas8'; // <-- KONEKSI KELAS 8 DITAMBAHKAN
import ModulKelas9 from './modules/kelas9/ModulKelas9'; // <-- KONEKSI KELAS 9 DITAMBAHKAN
import ModulTKA from './modules/tka/ModulTKA'; 

// =======================================================================
// 1. ENGINE AUDIO (SISTEM SUARA UI)
// =======================================================================
let audioCtx = null;
let lastHoverTime = 0;

const AudioEngine = {
  init: () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
  },
  play: (type) => {
    try {
      AudioEngine.init();
      const now = audioCtx.currentTime;
      if (type === 'hover') {
        if (now - lastHoverTime < 0.05) return;
        lastHoverTime = now;
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'hover') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(1200, now);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.02, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now); osc.stop(now + 0.06);
      } else if (type === 'click') {
        osc.type = 'square'; osc.frequency.setValueAtTime(900, now);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.05, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now); osc.stop(now + 0.11);
      } else if (type === 'boot') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 1);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.1, now + 0.5);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
        osc.start(now); osc.stop(now + 1.6);
      }
    } catch (e) {
      console.error('Audio failed', e);
    }
  }
};

// =======================================================================
// 2. STYLESHEET GLOBAL (CSS-IN-JS MASSIVE UI)
// =======================================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Orbitron:wght@400;700;900&family=Nunito:wght@400;600;700;800&family=Rajdhani:wght@500;600;700&display=swap');

    :root {
      --bg-void: #010103; --bg-city: #050510; --bg-panel: rgba(10, 10, 15, 0.85); --bg-card: rgba(20, 20, 25, 0.7);
      --neon-cyan: #00f3ff; --neon-pink: #ff00ea; --neon-green: #00ff66; --neon-amber: #ffaa00; --neon-red: #ff003c;
      --glow-cyan: 0 0 15px rgba(0, 243, 255, 0.5); --glow-pink: 0 0 15px rgba(255, 0, 234, 0.5); --glow-green: 0 0 15px rgba(0, 255, 102, 0.5); --glow-amber: 0 0 15px rgba(255, 170, 0, 0.5); --glow-red: 0 0 15px rgba(255, 0, 60, 0.5);
      --text-main: #f8fafc; --text-muted: #94a3b8; --text-dark: #0f172a;
      --font-ui: 'Orbitron', sans-serif; --font-code: 'Space Mono', monospace; --font-text: 'Nunito', sans-serif;
      --sidebar-width: 300px; --topbar-height: 80px;
    }
    
    * { box-sizing: border-box; margin: 0; padding: 0; scroll-behavior: smooth; }
    body { font-family: var(--font-text); background-color: var(--bg-void); color: var(--text-main); overflow: hidden; -webkit-font-smoothing: antialiased; }
    
    /* BACKGROUND ANIMATIONS & LAYERS */
    @keyframes scan { 0% { top: -10%; } 100% { top: 110%; } }
    @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes warningBlink { 0%, 100% { border-color: rgba(255, 170, 0, 0.8); box-shadow: 0 0 20px rgba(255, 170, 0, 0.4); } 50% { border-color: rgba(255, 170, 0, 0.2); box-shadow: 0 0 5px rgba(255, 170, 0, 0.1); } }

    .scan-line { position: fixed; top: 0; left: 0; width: 100vw; height: 4px; background: linear-gradient(90deg, transparent, var(--neon-cyan), transparent); opacity: 0.4; z-index: 9999; pointer-events: none; animation: scan 6s linear infinite; }
    .bg-grid { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 0; background-image: linear-gradient(rgba(0, 243, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 243, 255, 0.04) 1px, transparent 1px); background-size: 50px 50px; pointer-events: none; }
    #particle-canvas { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; z-index: 1; pointer-events: none; opacity: 0.6; }

    /* LAYOUT CORE */
    #app-container { display: flex; width: 100vw; height: 100vh; position: relative; z-index: 10; overflow: hidden; }
    .main-wrapper { display: flex; flex-direction: column; flex: 1; min-width: 0; position: relative; z-index: 11; }
    
    /* SIDEBAR UI */
    .sidebar { width: var(--sidebar-width); background: var(--bg-panel); border-right: 1px solid rgba(0, 243, 255, 0.15); display: flex; flex-direction: column; backdrop-filter: blur(15px); box-shadow: 10px 0 30px rgba(0,0,0,0.8); transition: margin-left 0.4s cubic-bezier(0.16, 1, 0.3, 1); z-index: 20; flex-shrink: 0; }
    .sidebar.collapsed { margin-left: calc(var(--sidebar-width) * -1); }
    .brand-box { height: var(--topbar-height); display: flex; align-items: center; padding: 0 30px; border-bottom: 1px dashed rgba(0,243,255,0.2); }
    .brand-logo { font-family: var(--font-ui); font-size: 1.8rem; font-weight: 900; color: #fff; text-shadow: var(--glow-cyan); letter-spacing: 3px; display: flex; align-items: center; gap: 12px; }
    .brand-icon-svg { width: 32px; height: 32px; fill: none; stroke: var(--neon-cyan); stroke-width: 2; filter: drop-shadow(0 0 5px var(--neon-cyan)); }
    
    .nav-container { flex: 1; padding: 30px 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; }
    .nav-container::-webkit-scrollbar { width: 4px; } .nav-container::-webkit-scrollbar-thumb { background: rgba(0,243,255,0.2); }
    .nav-label { font-family: var(--font-code); font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 2px; margin-bottom: 5px; padding-left: 10px; }
    .nav-item { display: flex; align-items: center; gap: 15px; width: 100%; padding: 16px 20px; background: transparent; border: 1px solid transparent; border-radius: 12px; color: var(--text-muted); font-family: var(--font-ui); font-size: 1.05rem; font-weight: 700; cursor: pointer; transition: all 0.3s ease; text-transform: uppercase; letter-spacing: 1px; position: relative; overflow: hidden; }
    .nav-item::before { content: ''; position: absolute; left: 0; top: 0; height: 100%; width: 0; background: rgba(0, 243, 255, 0.1); transition: 0.3s; z-index: 0; }
    .nav-item:hover::before { width: 100%; }
    .nav-item:hover { color: #fff; border-color: rgba(0, 243, 255, 0.3); transform: translateX(5px); }
    .nav-item.active { color: var(--neon-cyan); background: rgba(0, 243, 255, 0.05); border-color: rgba(0, 243, 255, 0.4); box-shadow: inset 5px 0 0 var(--neon-cyan); }
    .nav-icon { width: 22px; height: 22px; stroke: currentColor; fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; z-index: 1; }
    .nav-text { z-index: 1; }

    .user-profile { padding: 25px; border-top: 1px solid rgba(0,243,255,0.15); display: flex; align-items: center; gap: 15px; background: rgba(0,0,0,0.3); }
    .avatar { width: 45px; height: 45px; border-radius: 10px; background: rgba(0,243,255,0.1); border: 2px solid var(--neon-cyan); display: flex; align-items: center; justify-content: center; color: var(--neon-cyan); box-shadow: var(--glow-cyan); }
    .user-info { display: flex; flex-direction: column; }
    .user-name { font-family: var(--font-ui); font-size: 1rem; font-weight: bold; color: #fff; letter-spacing: 1px; }
    .user-rank { font-family: var(--font-code); font-size: 0.75rem; color: var(--neon-green); text-transform: uppercase; }

    /* TOP BAR UI */
    .top-bar { height: var(--topbar-height); min-height: var(--topbar-height); display: flex; align-items: center; justify-content: space-between; padding: 0 40px; background: rgba(5, 5, 10, 0.6); border-bottom: 1px solid rgba(0,243,255,0.1); backdrop-filter: blur(20px); z-index: 15; box-shadow: 0 5px 20px rgba(0,0,0,0.5); }
    .btn-toggle { background: rgba(0,243,255,0.05); border: 1px solid rgba(0, 243, 255, 0.3); color: var(--neon-cyan); cursor: pointer; transition: 0.3s; display: flex; align-items: center; justify-content: center; width: 45px; height: 45px; border-radius: 10px; }
    .btn-toggle:hover { background: rgba(0,243,255,0.2); box-shadow: var(--glow-cyan); transform: scale(1.05); }
    .sys-status { display: flex; align-items: center; gap: 12px; background: rgba(0,255,102,0.05); border: 1px solid rgba(0,255,102,0.2); padding: 8px 20px; border-radius: 30px; font-family: var(--font-code); font-size: 0.85rem; color: var(--neon-green); font-weight: bold; letter-spacing: 1px; box-shadow: inset 0 0 10px rgba(0,255,102,0.1); }
    .sys-dot { width: 8px; height: 8px; background: var(--neon-green); border-radius: 50%; box-shadow: var(--glow-green); animation: pulse 1.5s infinite; }

    /* CONTENT AREA */
    .scroll-area { flex: 1; overflow-y: auto; padding: 50px; position: relative; }
    .scroll-area::-webkit-scrollbar { width: 8px; } .scroll-area::-webkit-scrollbar-track { background: transparent; } .scroll-area::-webkit-scrollbar-thumb { background: rgba(0,243,255,0.2); border-radius: 10px; } .scroll-area::-webkit-scrollbar-thumb:hover { background: rgba(0,243,255,0.5); }
    .content-container { max-width: 1200px; margin: 0 auto; animation: slideUp 0.5s ease forwards; }

    /* TYPOGRAPHY */
    .badge { display: inline-flex; align-items: center; gap: 8px; background: rgba(255,0,234,0.1); border: 1px solid var(--neon-pink); color: var(--neon-pink); padding: 6px 16px; border-radius: 20px; font-family: var(--font-code); font-size: 0.85rem; font-weight: bold; letter-spacing: 1px; margin-bottom: 25px; box-shadow: var(--glow-pink); }
    .title-xl { font-family: var(--font-ui); font-size: 4rem; font-weight: 900; color: #fff; text-transform: uppercase; line-height: 1.1; margin-bottom: 20px; text-shadow: 0 0 20px rgba(0,243,255,0.3); letter-spacing: 2px; }
    .title-xl .hl { color: var(--neon-cyan); text-shadow: var(--glow-cyan); }
    .title-xl .hl-pink { color: var(--neon-pink); text-shadow: var(--glow-pink); }
    .title-xl .hl-amber { color: var(--neon-amber); text-shadow: var(--glow-amber); }
    .title-xl .hl-green { color: var(--neon-green); text-shadow: var(--glow-green); }
    .subtitle { font-family: var(--font-code); font-size: 1.2rem; color: var(--text-muted); line-height: 1.6; max-width: 800px; margin-bottom: 40px; }

    /* COMPONENTS: BUTTONS */
    .btn-cyber { display: inline-flex; align-items: center; justify-content: center; gap: 12px; font-family: var(--font-ui); font-size: 1.1rem; font-weight: 900; text-transform: uppercase; letter-spacing: 2px; padding: 16px 32px; border-radius: 8px; cursor: pointer; transition: all 0.3s ease; position: relative; overflow: hidden; background: transparent; border: 2px solid; outline: none; }
    .btn-cyber::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent); transition: 0.5s; }
    .btn-cyber:hover::before { left: 100%; }
    .btn-cyber:active { transform: scale(0.95); }
    .btn-cyan { color: var(--neon-cyan); border-color: var(--neon-cyan); box-shadow: inset 0 0 10px rgba(0,243,255,0.1); } .btn-cyan:hover { background: var(--neon-cyan); color: var(--text-dark); box-shadow: 0 0 20px rgba(0,243,255,0.6); }

    /* COMPONENTS: CARDS & GRIDS */
    .grid-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 30px; }
    .cyber-card { background: var(--bg-card); border: 1px solid rgba(255,255,255,0.05); padding: 30px; border-radius: 16px; position: relative; cursor: pointer; transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 10px 30px rgba(0,0,0,0.3); backdrop-filter: blur(10px); }
    .cyber-card::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 4px; transition: 0.3s; }
    .card-cyan::after { background: var(--neon-cyan); box-shadow: var(--glow-cyan); } .card-pink::after { background: var(--neon-pink); box-shadow: var(--glow-pink); } .card-amber::after { background: var(--neon-amber); box-shadow: var(--glow-amber); } .card-green::after { background: var(--neon-green); box-shadow: var(--glow-green); }
    .cyber-card:hover { transform: translateY(-10px); border-color: rgba(255,255,255,0.2); }
    .card-cyan:hover { box-shadow: 0 20px 40px rgba(0,0,0,0.5), inset 0 0 30px rgba(0,243,255,0.05); } .card-pink:hover { box-shadow: 0 20px 40px rgba(0,0,0,0.5), inset 0 0 30px rgba(255,0,234,0.05); } .card-amber:hover { box-shadow: 0 20px 40px rgba(0,0,0,0.5), inset 0 0 30px rgba(255,170,0,0.05); }
    .cc-icon { font-size: 3.5rem; margin-bottom: 20px; transition: 0.3s; } .cyber-card:hover .cc-icon { transform: scale(1.1); }
    .cc-title { font-family: var(--font-ui); font-size: 1.6rem; color: #fff; margin-bottom: 10px; font-weight: bold; }
    .cc-desc { font-size: 1rem; color: var(--text-muted); line-height: 1.6; flex-grow: 1; margin-bottom: 20px; }
    .cc-status { font-family: var(--font-code); font-size: 0.85rem; font-weight: bold; text-transform: uppercase; padding: 6px 12px; border-radius: 4px; display: inline-block; align-self: flex-start; }
    .st-ready { background: rgba(0,255,102,0.1); color: var(--neon-green); border: 1px solid rgba(0,255,102,0.3); } .st-dev { background: rgba(255,170,0,0.1); color: var(--neon-amber); border: 1px solid rgba(255,170,0,0.3); } .st-active { background: rgba(0,243,255,0.1); color: var(--neon-cyan); border: 1px solid rgba(0,243,255,0.3); }

    /* DASHBOARD WIDGETS */
    .dash-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 25px; margin-bottom: 40px; }
    .stat-box { background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.05); border-radius: 16px; padding: 30px; display: flex; align-items: center; gap: 25px; position: relative; overflow: hidden; }
    .stat-box::before { content:''; position:absolute; left:0; top:0; width:4px; height:100%; }
    .sb-cyan::before { background: var(--neon-cyan); box-shadow: var(--glow-cyan); } .sb-pink::before { background: var(--neon-pink); box-shadow: var(--glow-pink); } .sb-green::before { background: var(--neon-green); box-shadow: var(--glow-green); }
    .sb-icon { font-size: 3rem; } .sb-cyan .sb-icon{color:var(--neon-cyan);} .sb-pink .sb-icon{color:var(--neon-pink);} .sb-green .sb-icon{color:var(--neon-green);}
    .sb-val { font-family: var(--font-ui); font-size: 2.8rem; font-weight: 900; color: #fff; line-height: 1; margin-bottom: 5px; }
    .sb-label { font-family: var(--font-code); font-size: 0.9rem; color: var(--text-muted); text-transform: uppercase; }

    .dash-panels { display: grid; grid-template-columns: 2fr 1fr; gap: 30px; }
    @media (max-width: 1024px) { .dash-panels { grid-template-columns: 1fr; } }
    .panel { background: rgba(15, 15, 25, 0.6); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 35px; backdrop-filter: blur(10px); }
    .panel-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 25px; border-bottom: 1px dashed rgba(255,255,255,0.1); padding-bottom: 15px; }
    .panel-title { font-family: var(--font-ui); font-size: 1.4rem; color: #fff; display: flex; align-items: center; gap: 10px; }
    .log-list { display: flex; flex-direction: column; gap: 15px; }
    .log-item { display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; background: rgba(0,0,0,0.4); border-radius: 8px; border-left: 3px solid; font-family: var(--font-code); font-size: 0.95rem; transition: 0.2s; }
    .log-item:hover { transform: translateX(5px); background: rgba(255,255,255,0.05); }
    .log-cyan { border-color: var(--neon-cyan); } .log-pink { border-color: var(--neon-pink); } .log-green { border-color: var(--neon-green); } .log-amber { border-color: var(--neon-amber); }
    .log-time { color: var(--text-muted); font-size: 0.85rem; padding: 4px 10px; background: rgba(255,255,255,0.05); border-radius: 4px; }

    /* PLACEHOLDER & MODULE UI */
    .placeholder-box { background: rgba(10, 10, 15, 0.8); border: 2px solid var(--neon-amber); border-radius: 24px; padding: 60px 40px; text-align: center; position: relative; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5); animation: warningBlink 4s infinite; }
    .placeholder-box::before { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 10px; background: repeating-linear-gradient(45deg, var(--neon-amber), var(--neon-amber) 20px, transparent 20px, transparent 40px); }
    .ph-icon { font-size: 5rem; color: var(--neon-amber); margin-bottom: 20px; text-shadow: var(--glow-amber); }
    .ph-title { font-family: var(--font-ui); font-size: 2.5rem; color: #fff; text-transform: uppercase; margin-bottom: 15px; letter-spacing: 2px;}
    .ph-desc { font-family: var(--font-code); font-size: 1.2rem; color: var(--text-muted); max-width: 600px; margin: 0 auto 30px; line-height: 1.6; }
    
    .module-wrapper { background: rgba(10, 10, 15, 0.8); border: 1px solid rgba(255,255,255,0.1); border-radius: 24px; padding: 40px; position: relative; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5); margin-top: 20px;}

  `}</style>
);

// =======================================================================
// 3. KOMPONEN BACKGROUND (CANVAS PARTICLES UI)
// =======================================================================
const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 0.5;
        this.color = Math.random() > 0.5 ? '#00f3ff' : '#ff00ea';
      }
      update() {
        this.x += this.vx; this.y += this.vy;
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = 0.4;
        ctx.fill();
      }
    }

    const init = () => {
      resize();
      particles = Array.from({ length: 60 }, () => new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      animationFrameId = requestAnimationFrame(animate);
    };

    init(); animate();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas id="particle-canvas" ref={canvasRef} />;
};

// =======================================================================
// 4. DATABASE MOCKUP UI
// =======================================================================
const dbKategori = [
  { id: 'k5', title: 'Kelas 5', desc: 'Pecahan, Jarak, Kecepatan & Debit.', icon: '📐' },
  { id: 'k6', title: 'Kelas 6', desc: 'Bilangan Bulat, Lingkaran, Data.', icon: '📏' },
  { id: 'k7', title: 'Kelas 7', desc: 'Aljabar, PLSV, Aritmetika Sosial.', icon: '📊' },
  { id: 'k8', title: 'Kelas 8', desc: 'Persamaan Garis, Pythagoras, Pola.', icon: '📈' },
  { id: 'k9', title: 'Kelas 9', desc: 'Akar, Pangkat, Fungsi Kuadrat.', icon: '📉' },
  { id: 'tka', title: 'TKA SD/SMP', desc: 'Protokol Latihan Kemampuan Akademik.', icon: '🧠' },
  { id: 'osn', title: 'Olimpiade', desc: 'Analisis Lanjutan & Kombinatorika.', icon: '🏆' }
];

const dbGame = [
  { id: 'g1', title: 'Grid Decryptor', desc: 'Misi 1: Visualisasi & konversi 3 bahasa (Desimal, Pecahan, Persen).', icon: '🧩', type: 'pink' },
  { id: 'g2', title: 'The DARI Engine', desc: 'Misi 2: Hancurkan miskonsepsi pengurangan pada operasi kata "DARI".', icon: '🔥', type: 'pink' },
  { id: 'g3', title: 'Black Market', desc: 'Misi 3: Simulasi transaksi dengan diskon persen dunia nyata.', icon: '🛒', type: 'green' },
  { id: 'g4', title: 'PGL Visualizer', desc: 'Alat bantu visual menghitung Gradien (m) dari dua titik koordinat.', icon: '🧮', type: 'cyan' }
];


// =======================================================================
// 5. APLIKASI UTAMA (AXIOM CORE)
// =======================================================================
export default function App() {
  const [view, setView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeItem, setActiveItem] = useState(null);

  // Array pendeteksi modul mana saja yang sudah aktif (terkoneksi)
  const activeModules = ['k5', 'k6', 'k7', 'k8', 'k9', 'tka'];

  useEffect(() => {
    // Inisiasi suara boot (Sistem Menyala) saat pertama dimuat
    const handleFirstClick = () => {
      AudioEngine.play('boot');
      document.removeEventListener('click', handleFirstClick);
    };
    document.addEventListener('click', handleFirstClick);
    return () => document.removeEventListener('click', handleFirstClick);
  }, []);

  const nav = (target) => {
    AudioEngine.play('click');
    setView(target);
  };

  const openModule = (item, type) => {
    AudioEngine.play('click');
    setActiveItem(item);
    setView(type);
  };

  // Komponen Sidebar SVG Icons
  const Icons = {
    dash: <svg className="nav-icon" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>,
    book: <svg className="nav-icon" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>,
    game: <svg className="nav-icon" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"></rect><path d="M6 12h4"></path><path d="M8 10v4"></path><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line></svg>,
    bolt: <svg className="nav-icon" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>,
    menu: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
  };

  return (
    <div id="app-container">
      <GlobalStyles />
      <ParticleBackground />
      <div className="bg-grid"></div>
      <div className="scan-line"></div>

      {/* SIDEBAR */}
      <aside className={`sidebar ${!sidebarOpen ? 'collapsed' : ''}`}>
        <div className="brand-box">
          <div className="brand-logo">
            <svg className="brand-icon-svg" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            AXIOM CORE
          </div>
        </div>
        
        <div className="nav-container">
          <div className="nav-label">Main System</div>
          <button className={`nav-item ${view === 'dashboard' ? 'active' : ''}`} onClick={() => nav('dashboard')} onMouseEnter={() => AudioEngine.play('hover')}>
            {Icons.dash} <span className="nav-text">Command Center</span>
          </button>
          
          <div className="nav-label" style={{ marginTop: '20px' }}>Database</div>
          <button className={`nav-item ${view === 'materi' || view === 'detail-materi' ? 'active' : ''}`} onClick={() => nav('materi')} onMouseEnter={() => AudioEngine.play('hover')}>
            {Icons.book} <span className="nav-text">Arsip Teori</span>
          </button>
          <button className={`nav-item ${view === 'game' || view === 'detail-game' ? 'active' : ''}`} onClick={() => nav('game')} onMouseEnter={() => AudioEngine.play('hover')}>
            {Icons.game} <span className="nav-text">Modul Interaktif</span>
          </button>
          
          <div className="nav-label" style={{ marginTop: '20px' }}>Evaluation</div>
          <button className={`nav-item ${view === 'ujian' || view === 'detail-ujian' ? 'active' : ''}`} onClick={() => nav('ujian')} onMouseEnter={() => AudioEngine.play('hover')}>
            {Icons.bolt} <span className="nav-text">Protokol Ujian</span>
          </button>
        </div>

        <div className="user-profile">
          <div className="avatar"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>
          <div className="user-info">
            <span className="user-name">KAPTEN BARA</span>
            <span className="user-rank">Akses UI Core Lv.1</span>
          </div>
        </div>
      </aside>

      <div className="main-wrapper">
        {/* TOP BAR */}
        <header className="top-bar">
          <button className="btn-toggle" onClick={() => { AudioEngine.play('click'); setSidebarOpen(!sidebarOpen); }}>
            {Icons.menu}
          </button>
          <div className="sys-status">
            <div className="sys-dot"></div>
            UI CORE ONLINE
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="scroll-area">
          <div className="content-container">

            {/* VIEW: DASHBOARD */}
            {view === 'dashboard' && (
              <div>
                <div className="badge"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> DIAGNOSTIK VISUAL SELESAI</div>
                <h1 className="title-xl">Command <span className="hl">Center</span></h1>
                <p className="subtitle">Mode UI Foundation. Modul komponen terpisah (Kelas 5, 6, 7, 8, dan 9) kini telah direkoneksi secara masif ke dalam sistem navigasi.</p>
                
                <div className="dash-stats">
                  <div className="stat-box sb-cyan">
                    <div className="sb-icon">🎨</div>
                    <div><div className="sb-val">100%</div><div className="sb-label">CSS Rendered</div></div>
                  </div>
                  <div className="stat-box sb-pink">
                    <div className="sb-icon">✨</div>
                    <div><div className="sb-val">60</div><div className="sb-label">Partikel Aktif</div></div>
                  </div>
                  <div className="stat-box sb-green">
                    <div className="sb-icon">🛡️</div>
                    <div><div className="sb-val">Aman</div><div className="sb-label">Logika Dinonaktifkan</div></div>
                  </div>
                </div>

                <div className="dash-panels">
                  <div className="panel">
                    <div className="panel-header"><div className="panel-title">⚡ Log Rendering UI</div></div>
                    <div className="log-list">
                      <div className="log-item log-amber"><span>Koneksi Kelas 8 & 9 ditambahkan.</span><span className="log-time">Baru saja</span></div>
                      <div className="log-item log-green"><span>Koneksi komponen Kelas 5, 6, & 7 pulih.</span><span className="log-time">Hari Ini, 09:00</span></div>
                      <div className="log-item log-cyan"><span>Latar belakang partikel canvas termuat.</span><span className="log-time">Hari Ini, 08:50</span></div>
                    </div>
                  </div>
                  
                  <div className="panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                     {/* SVG RADAR CHART MOCKUP */}
                     <svg width="180" height="180" viewBox="0 0 100 100">
                        <polygon points="50,5 95,25 95,75 50,95 5,75 5,25" fill="none" stroke="rgba(0,243,255,0.2)" strokeWidth="1"/>
                        <polygon points="50,20 80,35 80,65 50,80 20,65 20,35" fill="none" stroke="rgba(0,243,255,0.2)" strokeWidth="1"/>
                        <line x1="50" y1="5" x2="50" y2="95" stroke="rgba(0,243,255,0.2)" strokeWidth="1"/>
                        <line x1="5" y1="25" x2="95" y2="75" stroke="rgba(0,243,255,0.2)" strokeWidth="1"/>
                        <line x1="5" y1="75" x2="95" y2="25" stroke="rgba(0,243,255,0.2)" strokeWidth="1"/>
                        
                        <polygon points="50,15 85,30 70,60 50,85 15,65 30,35" fill="rgba(0,255,102,0.3)" stroke="var(--neon-green)" strokeWidth="2" style={{ filter: 'drop-shadow(0 0 5px var(--neon-green))' }}/>
                        <circle cx="50" cy="15" r="3" fill="#fff" /> <circle cx="85" cy="30" r="3" fill="#fff" /> <circle cx="70" cy="60" r="3" fill="#fff" /> <circle cx="50" cy="85" r="3" fill="#fff" /> <circle cx="15" cy="65" r="3" fill="#fff" /> <circle cx="30" cy="35" r="3" fill="#fff" />
                     </svg>
                     <h3 style={{ fontFamily: 'var(--font-ui)', color: 'var(--neon-green)', marginTop: '20px' }}>UI RENDER STABIL</h3>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW: GUDANG MATERI (LIST) */}
            {view === 'materi' && (
              <div>
                <h1 className="title-xl">Arsip <span className="hl-amber">Teori</span></h1>
                <p className="subtitle">Tata letak untuk menampilkan daftar direktori PDF dan catatan pelajaran.</p>
                <div className="grid-cards">
                  {dbKategori.map(k => (
                    <div key={k.id} className="cyber-card card-amber" onClick={() => openModule(k, 'detail-materi')} onMouseEnter={() => AudioEngine.play('hover')}>
                      <div className="cc-icon">{k.icon}</div>
                      <div className="cc-title">{k.title}</div>
                      <div className="cc-desc">{k.desc}</div>
                      <div className={`cc-status ${activeModules.includes(k.id) ? 'st-active' : 'st-dev'}`}>
                        {activeModules.includes(k.id) ? 'MODUL TERKONEKSI' : 'MODUL UI'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW: DETAIL MATERI (MENGGUNAKAN KOMPONEN IMPORT) */}
            {view === 'detail-materi' && activeItem && (
              <div>
                <button className="btn-cyber" style={{ borderColor: 'var(--text-muted)', color: 'var(--text-muted)', marginBottom: '30px' }} onClick={() => nav('materi')} onMouseEnter={() => AudioEngine.play('hover')}>
                  ⬅ KEMBALI
                </button>
                
                {/* Komponen eksternal dipanggil di sini */}
                {activeItem.id === 'k5' && <ModulKelas5 playSound={() => AudioEngine.play('hover')} />}
                {activeItem.id === 'k6' && <ModulKelas6 playSound={() => AudioEngine.play('hover')} />}
                {activeItem.id === 'k7' && <ModulKelas7 playSound={() => AudioEngine.play('hover')} />}
                {activeItem.id === 'k8' && <ModulKelas8 playSound={() => AudioEngine.play('hover')} />}
                {activeItem.id === 'k9' && <ModulKelas9 playSound={() => AudioEngine.play('hover')} />}
                {activeItem.id === 'tka' && <ModulTKA playSound={() => AudioEngine.play('hover')} />}
                
                {/* Fallback jika modul belum aktif */}
                {!activeModules.includes(activeItem.id) && (
                  <div className="placeholder-box">
                    <div className="ph-icon">🚧</div>
                    <h2 className="ph-title">SISTEM DIKUNCI SEMENTARA</h2>
                    <p className="ph-desc">
                      Modul teori spesifik untuk <b>{activeItem.title}</b> belum dikoneksikan ke dalam *route* utama. Saat ini hanya Kelas 5, 6, 7, 8, dan 9 yang jalurnya terbuka.
                    </p>
                    <button className="btn-cyber btn-cyan" onClick={() => nav('materi')} onMouseEnter={() => AudioEngine.play('hover')}>
                      KEMBALI KE ARSIP TEORI
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* VIEW: GAME & KALKULATOR (LIST) */}
            {view === 'game' && (
              <div>
                <h1 className="title-xl">Modul <span className="hl-pink">Interaktif</span></h1>
                <p className="subtitle">Tata letak untuk menampilkan simulasi dan mesin kalkulator.</p>
                <div className="grid-cards">
                  {dbGame.map(g => (
                    <div key={g.id} className={`cyber-card card-${g.type}`} onClick={() => openModule(g, 'detail-game')} onMouseEnter={() => AudioEngine.play('hover')}>
                      <div className="cc-icon">{g.icon}</div>
                      <div className="cc-title">{g.title}</div>
                      <div className="cc-desc">{g.desc}</div>
                      <div className="cc-status st-dev">MODUL UI</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW: PROTOKOL UJIAN (LIST) */}
            {view === 'ujian' && (
              <div>
                <h1 className="title-xl">Protokol <span className="hl-green">Ujian</span></h1>
                <p className="subtitle">Tata letak untuk pintu masuk mode Cyber Gauntlet.</p>
                <div className="grid-cards">
                  <div className="cyber-card card-green" onClick={() => openModule({ title: 'Gauntlet Persentase' }, 'detail-ujian')} onMouseEnter={() => AudioEngine.play('hover')}>
                    <div className="cc-icon">💀</div>
                    <div className="cc-title">Gauntlet Persentase</div>
                    <div className="cc-desc">Mockup UI untuk masuk ke area ujian.</div>
                    <div className="cc-status st-dev">MODUL UI</div>
                  </div>
                  <div className="cyber-card card-cyan" onClick={() => openModule({ title: 'Gauntlet PGL' }, 'detail-ujian')} onMouseEnter={() => AudioEngine.play('hover')}>
                    <div className="cc-icon">📈</div>
                    <div className="cc-title">Gauntlet PGL</div>
                    <div className="cc-desc">Mockup UI untuk masuk ke area ujian.</div>
                    <div className="cc-status st-dev">MODUL UI</div>
                  </div>
                </div>
              </div>
            )}

            {/* COMMON VIEW: DETAIL PLACEHOLDER UNTUK GAME & UJIAN */}
            {(view === 'detail-game' || view === 'detail-ujian') && activeItem && (
              <div>
                <button className="btn-cyber" style={{ borderColor: 'var(--text-muted)', color: 'var(--text-muted)', marginBottom: '30px' }} onClick={() => nav(view.replace('detail-', ''))} onMouseEnter={() => AudioEngine.play('hover')}>
                  ⬅ KEMBALI
                </button>
                
                <div className="placeholder-box">
                  <div className="ph-icon">🚧</div>
                  <h2 className="ph-title">SISTEM DIKUNCI SEMENTARA</h2>
                  <p className="ph-desc">
                    Sesuai instruksi Komandan, seluruh logika dan fungsionalitas modul (termasuk game dan ujian) telah dibongkar untuk sementara waktu. Fokus operasi saat ini adalah menyempurnakan bentuk, warna, dan struktur UI latar belakang.
                  </p>
                  <button className="btn-cyber btn-cyan" onClick={() => nav('dashboard')} onMouseEnter={() => AudioEngine.play('hover')}>
                    KEMBALI KE COMMAND CENTER
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}