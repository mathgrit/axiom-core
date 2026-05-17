import React, { useState } from 'react';

// =======================================================================
// DATABASE MATERI KELAS 6
// =======================================================================
const babKelas6 = [
  { id: 'k6-1', title: 'Bilangan Bulat Negatif', progress: 0, color: '#00f0ff', iconType: 'integers' },
  { id: 'k6-2', title: 'Operasi Hitung [Ulasan]', progress: 0, color: '#ff00ff', iconType: 'operations' },
  { id: 'k6-3', title: 'Lingkaran', progress: 0, color: '#00ffaa', iconType: 'circle' },
  { id: 'k6-4', title: 'Luas & Vol. Bangun Ruang (I)', progress: 0, color: '#ffaa00', iconType: 'cube' },
  { id: 'k6-5', title: 'Luas & Vol. Bangun Ruang (II)', progress: 0, color: '#ff3366', iconType: 'pyramid' },
  { id: 'k6-6', title: 'Aplikasi Luas & Volume', progress: 0, color: '#00ccff', iconType: 'combined' },
  { id: 'k6-7', title: 'Mean, Median, dan Modus', progress: 0, color: '#a855f7', iconType: 'statistics' }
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
    case 'integers':
      return (
        <svg {...props}>
          <line x1="2" y1="12" x2="22" y2="12" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="5" y1="10" x2="5" y2="14" />
          <line x1="19" y1="10" x2="19" y2="14" />
          <text x="12" y="21" fontSize="6" fill={color} stroke="none" textAnchor="middle">0</text>
          <text x="5" y="8" fontSize="8" fill="#ff00ea" stroke="none" textAnchor="middle">-</text>
          <text x="19" y="8" fontSize="8" fill="#00ff66" stroke="none" textAnchor="middle">+</text>
        </svg>
      );
    case 'operations':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <path d="M5 6.5h3 M6.5 5v3" />
          <path d="M15.5 6.5h4" />
          <path d="M4.5 15.5l4 4 M8.5 15.5l-4 4" />
          <circle cx="17.5" cy="15.5" r="1" fill={color} stroke="none"/>
          <path d="M15.5 17.5h4" />
          <circle cx="17.5" cy="19.5" r="1" fill={color} stroke="none"/>
        </svg>
      );
    case 'circle':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="2" fill={color} stroke="none" />
          <line x1="12" y1="12" x2="21" y2="12" />
          <text x="16" y="9" fontSize="6" fill={color} stroke="none">r</text>
        </svg>
      );
    case 'cube':
      return (
        <svg {...props}>
          <polygon points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5" />
          <polyline points="4 7.5 12 12 20 7.5" />
          <line x1="12" y1="12" x2="12" y2="21" />
        </svg>
      );
    case 'pyramid':
      return (
        <svg {...props}>
          <polygon points="12 3 20 17 4 17" />
          <line x1="12" y1="3" x2="12" y2="17" />
          <polygon points="4 17 12 21 20 17" />
          <line x1="12" y1="3" x2="12" y2="21" />
        </svg>
      );
    case 'combined':
      return (
        <svg {...props}>
          <ellipse cx="8" cy="7" rx="4" ry="2" />
          <path d="M4 7v8c0 1.1 1.8 2 4 2s4-.9 4-2V7" />
          <rect x="12" y="11" width="8" height="8" rx="1" />
          <line x1="12" y1="15" x2="20" y2="15" />
          <line x1="16" y1="11" x2="16" y2="19" />
        </svg>
      );
    case 'statistics':
      return (
        <svg {...props}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 3v-2h8v2" />
          <rect x="7" y="9" width="10" height="2" fill={color} stroke="none" />
          <rect x="7" y="13" width="6" height="2" fill={color} stroke="none" />
          <rect x="7" y="17" width="8" height="2" fill={color} stroke="none" />
        </svg>
      );
    default:
      return null;
  }
};

// =======================================================================
// KOMPONEN UTAMA MODUL KELAS 6
// =======================================================================
const ModulKelas6 = ({ playSound }) => {
  const [activeBab, setActiveBab] = useState(null); // Otak State Management Tetap Dipertahankan

  // ---------------------------------------------------------------------
  // RENDER 1: JIKA SALAH SATU BAB DIKLIK (RUANG BACA MATERI)
  // ---------------------------------------------------------------------
  if (activeBab) {
    const bab = babKelas6.find(b => b.id === activeBab);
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
          ◀ KEMBALI KE ARSIP KELAS 6
        </button>

        {/* Papan Materi Utama */}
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
            <NeonIcon type={bab.iconType} color={bab.color} />
            {bab.title}
          </h2>
          <hr style={{ borderColor: `${bab.color}30`, margin: '25px 0' }} />
          
          <div style={{ color: '#d1d5db', lineHeight: '1.8', fontFamily: "'Space Mono', monospace", fontSize: '1.05rem' }}>
            <p style={{ color: bab.color }}>/* MEMULAI DEKRIPSI DATABASE MATERI... */</p>
            <br/>
            <p>Ruang baca untuk materi <strong>{bab.title}</strong> telah disiapkan. Komandan dapat menyuntikkan teks teori, gambar rumus, atau game interaktif di area ini nantinya.</p>
            <p>Status Data: <span style={{ color: '#00ff66' }}>MENUNGGU INPUT</span></p>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------
  // RENDER 2: HALAMAN DAFTAR MENU (DEFAULT) - SEKARANG MIRIP KELAS 5
  // ---------------------------------------------------------------------
  return (
    <div style={{ padding: '20px', width: '100%', animation: 'fadeIn 0.5s ease-out' }}>
      
      {/* Header Kelas 6 (Gaya Ikon Map Kelas 5) */}
      <h2 style={{ 
        color: '#00ffff', 
        fontFamily: "'Orbitron', sans-serif", 
        borderBottom: '1px dashed rgba(0, 243, 255, 0.3)',
        paddingBottom: '15px',
        marginBottom: '30px',
        textShadow: '0 0 10px rgba(0, 243, 255, 0.5)',
        display: 'flex',
        alignItems: 'center',
        gap: '15px'
      }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00ffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 22h14a2 2 0 0 0 2-2V7.5L14.5 2H6a2 2 0 0 0-2 2v4"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <path d="M2 15h10"></path>
          <path d="M9 18l3-3-3-3"></path>
        </svg>
        DIREKTORI DATA: KELAS 6
      </h2>

      {/* Grid Sistem (Gaya Vertikal Kelas 5) */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '25px' 
      }}>
        {babKelas6.map((bab) => (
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
            {/* Aksen Garis Atas (Bukan Garis Samping lagi) */}
            <div style={{ 
              position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', 
              backgroundColor: bab.color, boxShadow: `0 0 10px ${bab.color}` 
            }}></div>

            {/* Area Ikon dan Judul Vertikal */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '25px', flexGrow: 1 }}>
              <div className="svg-wrapper" style={{ 
                width: '60px', height: '60px', borderRadius: '12px',
                backgroundColor: `${bab.color}10`, border: `1px solid ${bab.color}30`,
                display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0
              }}>
                <NeonIcon type={bab.iconType} color={bab.color} />
              </div>
              
              <h3 style={{ 
                color: '#f8fafc', 
                fontSize: '1.1rem', 
                margin: 0,
                fontFamily: "'Space Mono', monospace",
                lineHeight: '1.4'
              }}>
                {bab.title}
              </h3>
            </div>
            
            {/* Progress Bar System Kelas 5 (Ada tulisan "DATA") */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ 
                color: bab.color, fontSize: '0.8rem', fontFamily: "'Orbitron', sans-serif", fontWeight: 'bold' 
              }}>
                {bab.progress}%
              </span>
              <div style={{ 
                flex: 1, height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', 
                borderRadius: '3px', overflow: 'hidden'
              }}>
                <div style={{ 
                  width: `${bab.progress}%`, height: '100%', 
                  backgroundColor: bab.color, boxShadow: `0 0 10px ${bab.color}`
                }}></div>
              </div>
              <span style={{ 
                color: 'var(--text-muted, #94a3b8)', fontSize: '0.75rem', fontFamily: "'Space Mono', monospace",
                border: `1px solid rgba(255,255,255,0.2)`, padding: '2px 6px', borderRadius: '4px'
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

export default ModulKelas6;