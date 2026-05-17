import React, { useState } from 'react';

// =======================================================================
// DATABASE MATERI KELAS 8 (BERDASARKAN TANGKAPAN LAYAR)
// =======================================================================
const babKelas8 = [
  { id: 'k8-1', title: 'Pengayaan: Bilangan Berpangkat (Eksponen)', progress: 0, color: '#00f0ff', iconType: 'eksponen' },
  { id: 'k8-2', title: 'Pengayaan: Bentuk Akar', progress: 0, color: '#ff00ff', iconType: 'akar' },
  { id: 'k8-3', title: 'Teorema Pythagoras', progress: 0, color: '#00ffaa', iconType: 'pythagoras' },
  { id: 'k8-4', title: 'Persamaan dan Pertidaksamaan Linear Satu Variabel', progress: 0, color: '#ffaa00', iconType: 'plsv' },
  { id: 'k8-5', title: 'Pengayaan: Koordinat Kartesius', progress: 0, color: '#ff3366', iconType: 'kartesius' },
  { id: 'k8-6', title: 'Relasi dan Fungsi', progress: 0, color: '#00ccff', iconType: 'fungsi' },
  { id: 'k8-7', title: 'Persamaan Garis Lurus (Fungsi Linear)', progress: 0, color: '#a855f7', iconType: 'pgl' },
  { id: 'k8-8', title: 'Statistika', progress: 0, color: '#00f0ff', iconType: 'statistika' },
  { id: 'k8-9', title: 'Pengayaan: Pola Bilangan', progress: 0, color: '#ff00ff', iconType: 'pola' },
  { id: 'k8-10', title: 'Pengayaan: Lingkaran', progress: 0, color: '#00ffaa', iconType: 'lingkaran' },
  { id: 'k8-11', title: 'Pengayaan: Garis Singgung Lingkaran', progress: 0, color: '#ffaa00', iconType: 'singgung' },
  { id: 'k8-12', title: 'Pengayaan: Logaritma', progress: 0, color: '#ff3366', iconType: 'logaritma' }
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
    case 'eksponen': // a^n
      return (
        <svg {...props}>
          <text x="8" y="16" fontSize="10" fill={color} stroke="none" fontFamily="'Space Mono', monospace" fontStyle="italic">a</text>
          <text x="15" y="10" fontSize="6" fill={color} stroke="none" fontFamily="'Space Mono', monospace" fontStyle="italic">n</text>
        </svg>
      );
    case 'akar': // √a
      return (
        <svg {...props}>
          <path d="M4 14 L8 20 L12 6 L20 6" />
          <text x="14" y="18" fontSize="8" fill={color} stroke="none" fontFamily="'Space Mono', monospace" fontStyle="italic">a</text>
        </svg>
      );
    case 'pythagoras': // Segitiga Siku-siku
      return (
        <svg {...props}>
          <polygon points="5 19, 19 19, 5 5" />
          <rect x="5" y="15" width="4" height="4" />
        </svg>
      );
    case 'plsv': // Timbangan Persamaan
      return (
        <svg {...props}>
          <path d="M12 20 V8" />
          <path d="M4 8 H20" />
          <path d="M4 8 L6 14 L2 14 Z" />
          <path d="M20 8 L22 14 L18 14 Z" />
          <line x1="8" y1="20" x2="16" y2="20" />
        </svg>
      );
    case 'kartesius': // Sumbu X Y
      return (
        <svg {...props}>
          <line x1="12" y1="2" x2="12" y2="22" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <circle cx="17" cy="7" r="1.5" fill={color} />
          <line x1="12" y1="7" x2="17" y2="7" strokeDasharray="2 2" strokeWidth="1" />
          <line x1="17" y1="12" x2="17" y2="7" strokeDasharray="2 2" strokeWidth="1" />
        </svg>
      );
    case 'fungsi': // Relasi Pemetaan
      return (
        <svg {...props}>
          <rect x="3" y="4" width="6" height="16" rx="3" />
          <rect x="15" y="4" width="6" height="16" rx="3" />
          <circle cx="6" cy="8" r="1" fill={color} />
          <circle cx="6" cy="16" r="1" fill={color} />
          <circle cx="18" cy="12" r="1" fill={color} />
          <line x1="7" y1="8" x2="17" y2="12" strokeWidth="1" strokeDasharray="1 2" />
          <line x1="7" y1="16" x2="17" y2="12" strokeWidth="1" strokeDasharray="1 2" />
        </svg>
      );
    case 'pgl': // Garis Lurus
      return (
        <svg {...props}>
          <line x1="12" y1="2" x2="12" y2="22" strokeWidth="1" opacity="0.5" />
          <line x1="2" y1="12" x2="22" y2="12" strokeWidth="1" opacity="0.5" />
          <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2.5" />
        </svg>
      );
    case 'statistika': // Diagram Batang
      return (
        <svg {...props}>
          <line x1="3" y1="20" x2="21" y2="20" />
          <rect x="5" y="12" width="4" height="8" fill={`${color}40`} />
          <rect x="10" y="6" width="4" height="14" fill={`${color}40`} />
          <rect x="15" y="16" width="4" height="4" fill={`${color}40`} />
        </svg>
      );
    case 'pola': // Pola Segitiga Titik
      return (
        <svg {...props} fill={color} stroke="none">
          <circle cx="12" cy="4" r="1.5" />
          <circle cx="9" cy="10" r="1.5" />
          <circle cx="15" cy="10" r="1.5" />
          <circle cx="6" cy="16" r="1.5" />
          <circle cx="12" cy="16" r="1.5" />
          <circle cx="18" cy="16" r="1.5" />
        </svg>
      );
    case 'lingkaran': // Lingkaran & Jari-jari
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="1.5" fill={color} />
          <line x1="12" y1="12" x2="18.5" y2="7.5" />
        </svg>
      );
    case 'singgung': // Garis Singgung Lingkaran
      return (
        <svg {...props}>
          <circle cx="10" cy="10" r="6" />
          <line x1="10" y1="10" x2="14.2" y2="14.2" strokeDasharray="1 2" strokeWidth="1" />
          <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2" />
        </svg>
      );
    case 'logaritma': // ^a log b
      return (
        <svg {...props}>
          <text x="3" y="10" fontSize="5" fill={color} stroke="none" fontFamily="'Space Mono', monospace">a</text>
          <text x="6" y="16" fontSize="8" fill={color} stroke="none" fontFamily="'Space Mono', monospace" fontWeight="bold">log</text>
          <text x="18" y="16" fontSize="8" fill={color} stroke="none" fontFamily="'Space Mono', monospace">b</text>
        </svg>
      );
    default:
      return null;
  }
};

// =======================================================================
// KOMPONEN UTAMA MODUL KELAS 8
// =======================================================================
const ModulKelas8 = ({ playSound }) => {
  const [activeBab, setActiveBab] = useState(null);

  // ---------------------------------------------------------------------
  // RENDER 1: JIKA SALAH SATU BAB DIKLIK (RUANG BACA MATERI)
  // ---------------------------------------------------------------------
  if (activeBab) {
    const bab = babKelas8.find(b => b.id === activeBab);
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
          ◀ KEMBALI KE ARSIP KELAS 8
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
      
      {/* Header Kelas 8 */}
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
        DIREKTORI DATA: KELAS 8
      </h2>

      {/* Grid Sistem */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '25px' 
      }}>
        {babKelas8.map((bab) => (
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
            
            {/* Progress Bar System */}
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

export default ModulKelas8;