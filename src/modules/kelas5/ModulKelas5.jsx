import React from 'react';

// =======================================================================
// MESIN RENDER IKON SVG (CYBERPUNK NEON VECTORS)
// =======================================================================
const renderIcon = (id, color) => {
  const props = {
    width: "42", height: "42", viewBox: "0 0 24 24", fill: "none",
    stroke: color, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round",
    style: { filter: `drop-shadow(0 0 8px ${color}80)`, transition: 'all 0.3s ease' }
  };

  switch (id) {
    case 'desimal': // Bilangan Desimal (Pie Chart / .5)
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2a10 10 0 0 1 10 10h-10z" fill={`${color}30`} />
          <text x="8" y="17" fontSize="7" textAnchor="middle" fill={color} stroke="none" fontFamily="'Space Mono', monospace" fontWeight="bold">.5</text>
        </svg>
      );
    case 'kuantitas': // Pengukuran Kuantitas Unit (Graph/Mean)
      return (
        <svg {...props}>
          <polyline points="3 20 3 4 9 10 15 4 21 20" />
          <line x1="1" y1="20" x2="23" y2="20" />
          <circle cx="15" cy="4" r="2" fill={color} stroke="none" />
        </svg>
      );
    case 'kali-desimal': // Perkalian Desimal
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="4" strokeDasharray="4 4" />
          <line x1="9" y1="9" x2="15" y2="15" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <circle cx="12" cy="19" r="1.5" fill={color} stroke="none" />
        </svg>
      );
    case 'bagi-desimal': // Pembagian Desimal
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="4" strokeDasharray="4 4" />
          <line x1="8" y1="12" x2="16" y2="12" />
          <circle cx="12" cy="8" r="1.5" fill={color} stroke="none" />
          <circle cx="12" cy="16" r="1.5" fill={color} stroke="none" />
        </svg>
      );
    case 'volume': // Bangun Ruang / Volume (Isometric Cube)
      return (
        <svg {...props}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
          <polygon points="12 12.01 20.73 6.96 21 16 12 22.08" fill={`${color}20`} />
        </svg>
      );
    case 'kelipatan': // Kelipatan (Tree Node / Hierarchy)
      return (
        <svg {...props}>
          <circle cx="12" cy="5" r="3" />
          <circle cx="6" cy="17" r="3" />
          <circle cx="18" cy="17" r="3" />
          <line x1="10.5" y1="7.6" x2="7.5" y2="14.4" />
          <line x1="13.5" y1="7.6" x2="16.5" y2="14.4" />
        </svg>
      );
    case 'pecahan': // Pecahan (Fraction Slash)
      return (
        <svg {...props}>
          <line x1="5" y1="19" x2="19" y2="5" />
          <rect x="4" y="5" width="5" height="5" rx="1" fill={`${color}40`} />
          <rect x="15" y="14" width="5" height="5" rx="1" />
        </svg>
      );
    case 'jumlah-kurang': // Penjumlahan & Pengurangan
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" strokeDasharray="4 2" />
          <path d="M7 10h4m-2-2v4" />
          <path d="M13 14h4" />
          <line x1="6" y1="20" x2="18" y2="4" strokeWidth="1" stroke={`${color}50`} />
        </svg>
      );
    case 'kali-bagi': // Perkalian & Pembagian
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" strokeDasharray="4 2" />
          <path d="M7 8l4 4m0-4l-4 4" />
          <path d="M13 14h4m-2-2v.01m0 3.99v.01" />
          <line x1="6" y1="20" x2="18" y2="4" strokeWidth="1" stroke={`${color}50`} />
        </svg>
      );
    case 'luas': // Luas Bangun Datar (Triangle Area)
      return (
        <svg {...props}>
          <polygon points="12 3 20 20 4 20" />
          <line x1="12" y1="3" x2="12" y2="20" strokeDasharray="2 2" />
          <line x1="12" y1="16" x2="15" y2="16" />
          <line x1="12" y1="12" x2="14" y2="12" />
        </svg>
      );
    case 'perbandingan': // Perbandingan (Scale / Balance)
      return (
        <svg {...props}>
          <line x1="12" y1="3" x2="12" y2="21" />
          <line x1="4" y1="7" x2="20" y2="7" />
          <polygon points="4 7 2 13 6 13" fill={`${color}30`} />
          <polygon points="20 7 18 13 22 13" />
          <line x1="8" y1="21" x2="16" y2="21" />
        </svg>
      );
    case 'lingkaran': // Segi Banyak & Lingkaran
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="12 4 19.5 9.5 16.5 18.5 7.5 18.5 4.5 9.5" fill={`${color}20`} strokeDasharray="3 3" />
        </svg>
      );
    case 'bangun-ruang': // Bangun Ruang (Prism/Cylinder)
      return (
        <svg {...props}>
          <path d="M4 10v10l6 2V12z" />
          <path d="M10 12l10-2v10l-10 2z" fill={`${color}10`} />
          <polygon points="4 10 14 8 20 10 10 12" fill={`${color}40`} />
        </svg>
      );
    case 'diagram': // Rasio dan Diagram
      return (
        <svg {...props}>
          <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
          <path d="M22 12A10 10 0 0 0 12 2v10z" fill={`${color}40`} />
        </svg>
      );
    default:
      return <svg {...props}><circle cx="12" cy="12" r="10" /></svg>;
  }
};

// =======================================================================
// KOMPONEN UTAMA MODUL KELAS 5
// =======================================================================
const ModulKelas5 = ({ playSound }) => {
  // Palet Warna Cyberpunk
  const colors = {
    cyan: '#00f3ff',
    pink: '#ff00ea',
    green: '#00ff66',
    amber: '#ffaa00'
  };

  // Database daftar materi Kelas 5 dengan pemetaan ikon dan warna
  const daftarMateri = [
    { id: 1, judul: "Bilangan Desimal dan Bilangan Bulat", progress: 0, iconId: "desimal", color: colors.cyan },
    { id: 2, judul: "Pengukuran Per Kuantitas Unit", progress: 0, iconId: "kuantitas", color: colors.amber },
    { id: 3, judul: "Perkalian Bilangan Desimal", progress: 0, iconId: "kali-desimal", color: colors.pink },
    { id: 4, judul: "Pembagian Bilangan Desimal", progress: 0, iconId: "bagi-desimal", color: colors.pink },
    { id: 5, judul: "Volume", progress: 0, iconId: "volume", color: colors.cyan },
    { id: 6, judul: "Kelipatan", progress: 0, iconId: "kelipatan", color: colors.green },
    { id: 7, judul: "Pecahan", progress: 0, iconId: "pecahan", color: colors.amber },
    { id: 8, judul: "Penjumlahan dan Pengurangan Pecahan", progress: 0, iconId: "jumlah-kurang", color: colors.green },
    { id: 9, judul: "Perkalian dan Pembagian Pecahan", progress: 0, iconId: "kali-bagi", color: colors.green },
    { id: 10, judul: "Luas Bangun Datar", progress: 0, iconId: "luas", color: colors.pink },
    { id: 11, judul: "Perbandingan", progress: 0, iconId: "perbandingan", color: colors.cyan },
    { id: 12, judul: "Segi Banyak Beraturan dan Lingkaran", progress: 0, iconId: "lingkaran", color: colors.amber },
    { id: 13, judul: "Bangun Ruang", progress: 0, iconId: "bangun-ruang", color: colors.cyan },
    { id: 14, judul: "Rasio dan Diagram", progress: 0, iconId: "diagram", color: colors.pink }
  ];

  return (
    <div style={{ padding: '20px', width: '100%', animation: 'fadeIn 0.5s ease-out' }}>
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
        DIREKTORI DATA: KELAS 5
      </h2>

      {/* Grid Sistem */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '25px' 
      }}>
        {daftarMateri.map((materi) => (
          <div 
            key={materi.id}
            onMouseEnter={playSound}
            style={{
              backgroundColor: 'var(--bg-card)',
              border: `1px solid ${materi.color}30`,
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
              e.currentTarget.style.borderColor = materi.color;
              e.currentTarget.style.boxShadow = `0 10px 30px rgba(0,0,0,0.6), inset 0 0 20px ${materi.color}20`;
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.querySelector('.svg-wrapper svg').style.transform = 'scale(1.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = `${materi.color}30`;
              e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.4)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.querySelector('.svg-wrapper svg').style.transform = 'scale(1)';
            }}
            onClick={() => alert(`Sistem Membuka Modul: ${materi.judul}\n(Engine belum dipasang)`)}
          >
            {/* Aksen Garis Atas */}
            <div style={{ 
              position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', 
              backgroundColor: materi.color, boxShadow: `0 0 10px ${materi.color}` 
            }}></div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '25px', flexGrow: 1 }}>
              <div className="svg-wrapper" style={{ 
                width: '60px', height: '60px', borderRadius: '12px',
                backgroundColor: `${materi.color}10`, border: `1px solid ${materi.color}30`,
                display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0
              }}>
                {renderIcon(materi.iconId, materi.color)}
              </div>
              
              <h3 style={{ 
                color: '#f8fafc', 
                fontSize: '1.1rem', 
                margin: 0,
                fontFamily: "'Space Mono', monospace",
                lineHeight: '1.4'
              }}>
                {materi.judul}
              </h3>
            </div>
            
            {/* Progress Bar System */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ 
                color: materi.color, fontSize: '0.8rem', fontFamily: "'Orbitron', sans-serif", fontWeight: 'bold' 
              }}>
                {materi.progress}%
              </span>
              <div style={{ 
                flex: 1, height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', 
                borderRadius: '3px', overflow: 'hidden'
              }}>
                <div style={{ 
                  width: `${materi.progress}%`, height: '100%', 
                  backgroundColor: materi.color, boxShadow: `0 0 10px ${materi.color}`
                }}></div>
              </div>
              <span style={{ 
                color: 'var(--text-muted)', fontSize: '0.75rem', fontFamily: "'Space Mono', monospace",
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

export default ModulKelas5;