import React, { useState } from 'react';

// =======================================================================
// DATABASE MATERI KELAS 7 (BERDASARKAN TANGKAPAN LAYAR)
// =======================================================================
const babKelas7 = [
  { id: 'k7-1', title: 'Bilangan Bulat I', progress: 0, color: '#00f0ff', iconType: 'bulat1' },
  { id: 'k7-2', title: 'Bilangan Bulat II', progress: 0, color: '#ff00ff', iconType: 'bulat2' },
  { id: 'k7-3', title: 'Pecahan I', progress: 0, color: '#00ffaa', iconType: 'pecahan1' },
  { id: 'k7-4', title: 'Pecahan II', progress: 0, color: '#ffaa00', iconType: 'pecahan2' },
  { id: 'k7-5', title: 'Himpunan', progress: 0, color: '#ff3366', iconType: 'himpunan' },
  { id: 'k7-6', title: 'Aljabar', progress: 0, color: '#00ccff', iconType: 'aljabar' },
  { id: 'k7-7', title: 'Perbandingan', progress: 0, color: '#a855f7', iconType: 'perbandingan' },
  { id: 'k7-8', title: 'Pengayaan: Garis dan Sudut', progress: 0, color: '#00f0ff', iconType: 'garis-sudut' },
  { id: 'k7-9', title: 'Pengayaan: Segi Empat', progress: 3, color: '#ff00ff', iconType: 'segiempat' },
  { id: 'k7-10', title: 'Pengayaan: Segitiga', progress: 0, color: '#00ffaa', iconType: 'segitiga' },
  { id: 'k7-11', title: 'Kekongruenan dan Kesebangunan', progress: 0, color: '#ffaa00', iconType: 'kongruen' },
  { id: 'k7-12', title: 'Penyajian Data', progress: 0, color: '#ff3366', iconType: 'data' }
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
    case 'bulat1': // 2+x=5
      return (
        <svg {...props}>
          <rect x="2" y="6" width="20" height="12" rx="2" fill={`${color}20`} stroke="none" />
          <text x="12" y="15" fontSize="7" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace" fontWeight="bold">2+x=5</text>
        </svg>
      );
    case 'bulat2': // a^n
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="2" fill={`${color}20`} stroke="none" />
          <text x="10" y="16" fontSize="10" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace" fontStyle="italic">a</text>
          <text x="16" y="10" fontSize="6" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace" fontStyle="italic">n</text>
        </svg>
      );
    case 'pecahan1': // a/b
      return (
        <svg {...props}>
          <text x="12" y="9" fontSize="8" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace" fontStyle="italic">a</text>
          <line x1="8" y1="12" x2="16" y2="12" />
          <text x="12" y="21" fontSize="8" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace" fontStyle="italic">b</text>
        </svg>
      );
    case 'pecahan2': // 0,02
      return (
        <svg {...props}>
          <rect x="3" y="7" width="18" height="10" rx="2" fill={`${color}20`} stroke="none" />
          <text x="12" y="15" fontSize="7" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace" fontWeight="bold">0,02</text>
        </svg>
      );
    case 'himpunan': // A={...}
      return (
        <svg {...props}>
          <rect x="2" y="7" width="20" height="10" rx="2" fill={`${color}20`} stroke="none" />
          <text x="12" y="14" fontSize="6" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace" fontWeight="bold">A={"{1,2..}"}</text>
        </svg>
      );
    case 'aljabar': // ab^2, xy
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="2" fill={`${color}20`} stroke="none" />
          <text x="12" y="11" fontSize="5" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace">ab²</text>
          <text x="12" y="18" fontSize="5" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace">xy</text>
        </svg>
      );
    case 'perbandingan': // x1/x2 = y1/y2
      return (
        <svg {...props}>
          <rect x="2" y="4" width="20" height="16" rx="2" fill={`${color}20`} stroke="none" />
          <text x="7" y="10" fontSize="5" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace">x1</text>
          <line x1="5" y1="12" x2="9" y2="12" strokeWidth="1" />
          <text x="7" y="18" fontSize="5" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace">x2</text>
          
          <text x="12" y="14" fontSize="6" fill={color} stroke="none" textAnchor="middle">=</text>
          
          <text x="17" y="10" fontSize="5" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace">y1</text>
          <line x1="15" y1="12" x2="19" y2="12" strokeWidth="1" />
          <text x="17" y="18" fontSize="5" fill={color} stroke="none" textAnchor="middle" fontFamily="'Space Mono', monospace">y2</text>
        </svg>
      );
    case 'garis-sudut': // Sudut dan Garis
      return (
        <svg {...props}>
          <line x1="4" y1="20" x2="20" y2="20" />
          <line x1="4" y1="20" x2="16" y2="6" />
          <path d="M 10 20 A 6 6 0 0 0 11.5 11.5" />
        </svg>
      );
    case 'segiempat': // Persegi Biru
      return (
        <svg {...props} fill={`${color}40`}>
          <rect x="5" y="5" width="14" height="14" strokeWidth="2" />
        </svg>
      );
    case 'segitiga': // Segitiga Biru
      return (
        <svg {...props} fill={`${color}40`}>
          <polygon points="12 4 4 20 20 20" strokeWidth="2" />
        </svg>
      );
    case 'kongruen': // Kesebangunan Trapesium
      return (
        <svg {...props}>
          <polygon points="2 16 6 8 10 8 12 16" />
          <polygon points="13 16 17 8 21 8 23 16" />
        </svg>
      );
    case 'data': // Papan Dada Statistik
      return (
        <svg {...props}>
          <rect x="6" y="4" width="12" height="16" rx="1" />
          <path d="M 9 4 V 2 H 15 V 4" />
          <line x1="9" y1="10" x2="15" y2="10" />
          <line x1="9" y1="14" x2="13" y2="14" />
          <circle cx="15" cy="16" r="1.5" fill={color} stroke="none" />
        </svg>
      );
    default:
      return null;
  }
};

// =======================================================================
// KOMPONEN UTAMA MODUL KELAS 7
// =======================================================================
const ModulKelas7 = ({ playSound }) => {
  const [activeBab, setActiveBab] = useState(null); // Otak State Management Tetap Dipertahankan

  // ---------------------------------------------------------------------
  // RENDER 1: JIKA SALAH SATU BAB DIKLIK (RUANG BACA MATERI)
  // ---------------------------------------------------------------------
  if (activeBab) {
    const bab = babKelas7.find(b => b.id === activeBab);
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
          ◀ KEMBALI KE ARSIP KELAS 7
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
  // RENDER 2: HALAMAN DAFTAR MENU (DEFAULT)
  // ---------------------------------------------------------------------
  return (
    <div style={{ padding: '20px', width: '100%', animation: 'fadeIn 0.5s ease-out' }}>
      
      {/* Header Kelas 7 (Gaya Ikon Map) */}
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
        DIREKTORI DATA: KELAS 7
      </h2>

      {/* Grid Sistem (Gaya Vertikal Kelas 6) */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '25px' 
      }}>
        {babKelas7.map((bab) => (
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
            
            {/* Progress Bar System Kelas 7 (Ada tulisan "DATA") */}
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

export default ModulKelas7;