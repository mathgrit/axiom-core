import React, { useState } from 'react';

// =======================================================================
// DATABASE MATERI KELAS 9 (BERDASARKAN TANGKAPAN LAYAR)
// =======================================================================
const babKelas9 = [
  { id: 'k9-1', title: 'Sistem Persamaan Linear Dua Variabel', progress: 0, color: '#00f0ff', iconType: 'spldv' },
  { id: 'k9-2', title: 'Bangun Ruang Sisi Datar', progress: 0, color: '#ff00ff', iconType: 'brsd' },
  { id: 'k9-3', title: 'Bangun Ruang Sisi Lengkung', progress: 0, color: '#00ffaa', iconType: 'brsl' },
  { id: 'k9-4', title: 'Transformasi Geometri', progress: 0, color: '#ffaa00', iconType: 'transformasi' },
  { id: 'k9-5', title: 'Peluang', progress: 0, color: '#ff3366', iconType: 'peluang' },
  { id: 'k9-6', title: 'Pengayaan: Persamaan Kuadrat', progress: 0, color: '#00ccff', iconType: 'persamaan-kuadrat' },
  { id: 'k9-7', title: 'Pengayaan: Fungsi Kuadrat', progress: 0, color: '#a855f7', iconType: 'fungsi-kuadrat' }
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
    case 'spldv': // Dua garis linear berpotongan
      return (
        <svg {...props}>
          <line x1="4" y1="20" x2="20" y2="4" strokeWidth="2.5" />
          <line x1="4" y1="4" x2="20" y2="20" strokeWidth="2.5" opacity="0.5" />
          <circle cx="12" cy="12" r="2.5" fill={color} stroke="none" />
        </svg>
      );
    case 'brsd': // Kubus Isometrik / Bangun Ruang Datar
      return (
        <svg {...props}>
          <polygon points="12 2 22 7 22 17 12 22 2 17 2 7" fill="none" />
          <polyline points="2 7 12 12 22 7" />
          <line x1="12" y1="12" x2="12" y2="22" />
        </svg>
      );
    case 'brsl': // Tabung & Kerucut / Bangun Ruang Lengkung
      return (
        <svg {...props}>
          {/* Tabung */}
          <ellipse cx="8" cy="18" rx="4" ry="2" />
          <ellipse cx="8" cy="8" rx="4" ry="2" />
          <line x1="4" y1="8" x2="4" y2="18" />
          <line x1="12" y1="8" x2="12" y2="18" />
          {/* Kerucut */}
          <ellipse cx="18" cy="18" rx="3" ry="1.5" />
          <path d="M15 18 L18 6 L21 18" />
        </svg>
      );
    case 'transformasi': // Translasi / Refleksi Segitiga
      return (
        <svg {...props}>
          <polygon points="4 16 10 16 7 10" strokeDasharray="2 2" opacity="0.6" />
          <polygon points="14 10 20 10 17 4" strokeWidth="2" />
          <line x1="8" y1="12" x2="15" y2="6" strokeWidth="1" strokeDasharray="1 2" />
          <polyline points="13 6 15 6 15 8" strokeWidth="1" />
        </svg>
      );
    case 'peluang': // Dadu Muka 5
      return (
        <svg {...props}>
          <rect x="4" y="4" width="16" height="16" rx="3" strokeWidth="2" />
          <circle cx="8" cy="8" r="1.5" fill={color} stroke="none" />
          <circle cx="16" cy="16" r="1.5" fill={color} stroke="none" />
          <circle cx="12" cy="12" r="1.5" fill={color} stroke="none" />
          <circle cx="16" cy="8" r="1.5" fill={color} stroke="none" />
          <circle cx="8" cy="16" r="1.5" fill={color} stroke="none" />
        </svg>
      );
    case 'persamaan-kuadrat': // Parabola memotong sumbu X
      return (
        <svg {...props}>
          <line x1="2" y1="12" x2="22" y2="12" strokeWidth="1" />
          <path d="M4 4 Q12 24 20 4" strokeWidth="2" />
          <circle cx="7.5" cy="12" r="1.5" fill={color} stroke="none" />
          <circle cx="16.5" cy="12" r="1.5" fill={color} stroke="none" />
        </svg>
      );
    case 'fungsi-kuadrat': // Grafik Parabola Penuh dengan Sumbu Y
      return (
        <svg {...props}>
          <line x1="12" y1="2" x2="12" y2="22" strokeWidth="1" opacity="0.5" />
          <line x1="2" y1="12" x2="22" y2="12" strokeWidth="1" opacity="0.5" />
          <path d="M6 20 Q12 0 18 20" strokeWidth="2.5" />
        </svg>
      );
    default:
      return null;
  }
};

// =======================================================================
// KOMPONEN UTAMA MODUL KELAS 9
// =======================================================================
const ModulKelas9 = ({ playSound }) => {
  const [activeBab, setActiveBab] = useState(null);

  // ---------------------------------------------------------------------
  // RENDER 1: JIKA SALAH SATU BAB DIKLIK (RUANG BACA MATERI)
  // ---------------------------------------------------------------------
  if (activeBab) {
    const bab = babKelas9.find(b => b.id === activeBab);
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
          ◀ KEMBALI KE ARSIP KELAS 9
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
      
      {/* Header Kelas 9 */}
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
        DIREKTORI DATA: KELAS 9
      </h2>

      {/* Grid Sistem */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
        gap: '25px' 
      }}>
        {babKelas9.map((bab) => (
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

export default ModulKelas9;