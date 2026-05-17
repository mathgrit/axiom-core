import React, { useState } from 'react';

// =======================================================================
// DATABASE MATERI TKA SD/SMP
// =======================================================================
const babTKA = [
  { id: 'tka-1', title: 'Kemampuan Verbal (Sinonim & Antonim)', progress: 0, color: '#00f0ff', iconType: 'verbal' },
  { id: 'tka-2', title: 'Kemampuan Kuantitatif (Deret & Aritmetika)', progress: 0, color: '#ff00ff', iconType: 'kuantitatif' },
  { id: 'tka-3', title: 'Penalaran Logis (Silogisme)', progress: 0, color: '#00ffaa', iconType: 'logika' },
  { id: 'tka-4', title: 'Penalaran Spasial (Pola Gambar)', progress: 0, color: '#ffaa00', iconType: 'spasial' },
  { id: 'tka-5', title: 'SIMULASI: TKA SD Terpadu', progress: 0, color: '#ff3366', iconType: 'simulasi-sd' },
  { id: 'tka-6', title: 'SIMULASI: TKA SMP Terpadu', progress: 0, color: '#00ccff', iconType: 'simulasi-smp' }
];

// =======================================================================
// SISTEM IKON VEKTOR (CYBERPUNK NEON VECTORS)
// =======================================================================
const NeonIcon = ({ type, color }) => {
  const props = {
    width: "42",
    height: "42",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      filter: `drop-shadow(0 0 8px ${color}80)`,
      transition: 'all 0.3s ease'
    }
  };

  switch (type) {
    case 'verbal': // Ikon Teks / Chat Bubble
      return (
        <svg {...props}>
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          <line x1="9" y1="10" x2="15" y2="10"></line>
          <line x1="9" y1="14" x2="15" y2="14"></line>
        </svg>
      );
    case 'kuantitatif': // Ikon Matematika / Abacus
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
          <circle cx="9" cy="9" r="2"></circle>
          <circle cx="9" cy="15" r="2"></circle>
          <line x1="15" y1="3" x2="15" y2="21"></line>
          <circle cx="15" cy="7" r="2"></circle>
          <circle cx="15" cy="13" r="2"></circle>
        </svg>
      );
    case 'logika': // Ikon Node / Brain Network
      return (
        <svg {...props}>
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
      );
    case 'spasial': // Ikon Kubus 3D
      return (
        <svg {...props}>
          <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon>
          <line x1="12" y1="22" x2="12" y2="15.5"></line>
          <polyline points="22 8.5 12 15.5 2 8.5"></polyline>
          <polyline points="2 15.5 12 8.5 22 15.5"></polyline>
          <line x1="12" y1="2" x2="12" y2="8.5"></line>
        </svg>
      );
    case 'simulasi-sd': // Ikon Badge Simulasi
      return (
        <svg {...props}>
          <path d="M12 15l-3 1.5 1-3.5-2.5-2h3.5l1-3.5 1 3.5h3.5l-2.5 2 1 3.5z"></path>
          <circle cx="12" cy="12" r="10"></circle>
        </svg>
      );
    case 'simulasi-smp': // Ikon Target Simulasi
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10"></circle>
          <circle cx="12" cy="12" r="6"></circle>
          <circle cx="12" cy="12" r="2"></circle>
        </svg>
      );
    default:
      return null;
  }
};

// =======================================================================
// KOMPONEN UTAMA MODUL TKA
// =======================================================================
const ModulTKA = ({ playSound }) => {
  const [activeBab, setActiveBab] = useState(null);

  // ---------------------------------------------------------------------
  // RENDER 1: JIKA SALAH SATU BAB DIKLIK (RUANG BACA / SIMULASI)
  // ---------------------------------------------------------------------
  if (activeBab) {
    const bab = babTKA.find(b => b.id === activeBab);
    return (
      <div style={{ padding: '20px', width: '100%', animation: 'fadeIn 0.5s ease-out', boxSizing: 'border-box' }}>
        
        {/* Tombol Evakuasi */}
        <button 
          onClick={() => {
            setActiveBab(null);
            if (playSound) playSound('click');
          }}
          style={{
            backgroundColor: 'rgba(0,0,0,0.5)',
            border: `1px solid ${bab.color}`,
            color: bab.color,
            padding: '12px 24px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontFamily: "'Space Mono', monospace",
            fontWeight: 'bold',
            marginBottom: '25px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.3s ease',
            boxShadow: `0 0 15px ${bab.color}30`
          }}
          onMouseEnter={(e) => { e.target.style.backgroundColor = `${bab.color}20`; if(playSound) playSound('hover'); }}
          onMouseLeave={(e) => { e.target.style.backgroundColor = 'rgba(0,0,0,0.5)'; }}
        >
          ◀ KEMBALI KE ARSIP TKA
        </button>

        {/* Papan Materi Utama / Area Simulasi */}
        <div style={{
          backgroundColor: 'rgba(15, 20, 30, 0.85)',
          border: `1px solid ${bab.color}50`,
          borderRadius: '16px',
          padding: '40px',
          boxShadow: `0 0 40px ${bab.color}20, inset 0 0 20px rgba(0,0,0,0.5)`
        }}>
          <h2 style={{
            color: bab.color, marginTop: 0, fontFamily: "'Orbitron', sans-serif",
            fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '20px',
            textShadow: `0 0 15px ${bab.color}80`
          }}>
            {bab.title}
          </h2>
          <hr style={{ borderColor: `${bab.color}30`, margin: '25px 0' }} />
          
          <div style={{ color: '#d1d5db', lineHeight: '1.8', fontFamily: "'Space Mono', monospace", fontSize: '1.05rem' }}>
            <p style={{ color: bab.color }}>{'>'} PROTOKOL SIMULASI TKA DIAKTIFKAN...</p>
            <p>Ruang uji coba untuk <strong>{bab.title}</strong> telah disiapkan. Komandan dapat menyuntikkan bank soal atau ujian interaktif di area ini nantinya.</p>
            <p>Status Modul: <span style={{ color: '#00ff66' }}>MENUNGGU INPUT DATABASE SOAL █</span></p>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // RENDER 2: HALAMAN DAFTAR MENU TKA (DEFAULT)
  // ---------------------------------------------------------------------
  return (
    <div style={{ padding: '20px', width: '100%', animation: 'fadeIn 0.5s ease-out' }}>
      
      {/* Header TKA */}
      <h2 style={{ 
        color: '#00ffff', fontFamily: "'Orbitron', sans-serif", borderBottom: '1px dashed rgba(0, 243, 255, 0.3)',
        paddingBottom: '15px', marginBottom: '30px', textShadow: '0 0 10px rgba(0, 243, 255, 0.5)',
        display: 'flex', alignItems: 'center', gap: '15px'
      }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00ffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
        </svg>
        DIREKTORI DATA: TKA SD & SMP
      </h2>

      {/* Grid Sistem (Gaya Vertikal) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px' }}>
        {babTKA.map((bab) => (
          <div 
            key={bab.id}
            onMouseEnter={() => { if(playSound) playSound('hover'); }}
            style={{
              backgroundColor: 'var(--bg-card, rgba(20, 25, 35, 0.8))',
              border: `1px solid ${bab.color}30`,
              borderRadius: '12px',
              padding: '25px',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 10px 20px rgba(0,0,0,0.4)',
              backdropFilter: 'blur(10px)',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = bab.color;
              e.currentTarget.style.boxShadow = `0 10px 30px rgba(0,0,0,0.6), inset 0 0 20px ${bab.color}20`;
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.querySelector('.svg-wrapper svg').style.transform = 'scale(1.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = `${bab.color}30`;
              e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.4)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.querySelector('.svg-wrapper svg').style.transform = 'scale(1)';
            }}
            onClick={() => {
              setActiveBab(bab.id);
              if (playSound) playSound('click');
            }}
          >
            {/* Aksen Garis Atas */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', backgroundColor: bab.color, boxShadow: `0 0 10px ${bab.color}` }}></div>

            {/* Area Ikon dan Judul Vertikal */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '25px', flexGrow: 1 }}>
              <div className="svg-wrapper" style={{
                width: '60px', height: '60px', borderRadius: '12px',
                backgroundColor: `${bab.color}10`, border: `1px solid ${bab.color}30`,
                display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0
              }}>
                <NeonIcon type={bab.iconType} color={bab.color} />
              </div>
              <h3 style={{ color: '#f8fafc', fontSize: '1.1rem', margin: 0, fontFamily: "'Space Mono', monospace", lineHeight: '1.4' }}>
                {bab.title}
              </h3>
            </div>

            {/* Progress Bar System */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ color: bab.color, fontSize: '0.8rem', fontFamily: "'Orbitron', sans-serif", fontWeight: 'bold' }}>
                {bab.progress}%
              </span>
              <div style={{ flex: 1, height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${bab.progress}%`, height: '100%', backgroundColor: bab.color, boxShadow: `0 0 10px ${bab.color}` }}></div>
              </div>
              <span style={{
                color: 'var(--text-muted, #94a3b8)', fontSize: '0.75rem', fontFamily: "'Space Mono', monospace",
                border: '1px solid rgba(255,255,255,0.2)', padding: '2px 6px', borderRadius: '4px'
              }}>
                DATA
              </span>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModulTKA;