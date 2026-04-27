// Halrizon Website UI Kit — Shared Components
// Load with <script type="text/babel" src="Components.jsx">

const { useState, useEffect, useRef } = React;

// ── Nav ──────────────────────────────────────────────────────
function Nav({ currentPage, onNavigate }) {
  const navStyle = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 48px', height: 64,
    borderBottom: '1px solid rgba(255,255,255,0.07)',
    background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(12px)',
  };
  const links = ['Sobre', 'Produtos', 'Manifesto', 'Contato'];
  return (
    <nav style={navStyle}>
      <div style={{display:'flex', alignItems:'center', gap: 8, cursor:'pointer'}} onClick={() => onNavigate('home')}>
        <img src="../../assets/logo-dark.png" style={{height: 22}} alt="halrizon" />
      </div>
      <div style={{display:'flex', gap: 32}}>
        {links.map(l => (
          <span key={l} style={{
            fontFamily: 'DM Sans, sans-serif', fontSize: 14, cursor: 'pointer',
            color: currentPage === l.toLowerCase() ? '#fff' : 'rgba(255,255,255,0.5)',
            transition: 'color 200ms', letterSpacing: '0.01em',
          }}
          onClick={() => onNavigate(l.toLowerCase())}
          onMouseEnter={e => e.target.style.color = '#fff'}
          onMouseLeave={e => e.target.style.color = currentPage === l.toLowerCase() ? '#fff' : 'rgba(255,255,255,0.5)'}
          >{l}</span>
        ))}
      </div>
      <button style={{
        fontFamily: 'DM Sans, sans-serif', fontSize: 13, fontWeight: 500,
        background: '#fff', color: '#000', border: 'none', borderRadius: 4,
        padding: '8px 20px', cursor: 'pointer', letterSpacing: '0.01em',
      }}>Solicitar demo</button>
    </nav>
  );
}

// ── Hero ─────────────────────────────────────────────────────
function Hero({ onNavigate }) {
  return (
    <section style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      justifyContent: 'center', padding: '0 48px',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Subtle grid bg */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
        maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black, transparent)',
      }} />
      {/* Swoosh watermark */}
      <img src="../../assets/swoosh.png" style={{
        position: 'absolute', right: -60, bottom: 80, width: 500, opacity: 0.04,
        filter: 'invert(1)',
      }} />
      <div style={{maxWidth: 760, position: 'relative', zIndex: 1}}>
        <div style={{
          fontFamily: 'DM Sans, sans-serif', fontSize: 11, fontWeight: 600,
          letterSpacing: '0.12em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.35)', marginBottom: 32,
        }}>GovTech · Brasil · 2025</div>
        <h1 style={{
          fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(40px, 6vw, 80px)',
          fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.04em',
          color: '#fff', marginBottom: 24,
        }}>
          O horizonte não é<br/>um limite.<br/>
          <span style={{color: 'rgba(255,255,255,0.35)', fontWeight: 300}}>É um chamado.</span>
        </h1>
        <p style={{
          fontFamily: 'DM Sans, sans-serif', fontSize: 18, lineHeight: 1.65,
          color: 'rgba(255,255,255,0.5)', maxWidth: 520, marginBottom: 40,
        }}>
          Transformamos complexidade em clareza — fortalecendo a efetividade governamental com inteligência artificial e tecnologia de ponta.
        </p>
        <div style={{display: 'flex', gap: 12}}>
          <button onClick={() => onNavigate('produtos')} style={{
            fontFamily: 'DM Sans, sans-serif', fontSize: 15, fontWeight: 500,
            background: '#fff', color: '#000', border: 'none', borderRadius: 4,
            padding: '12px 28px', cursor: 'pointer',
          }}>Ver produtos</button>
          <button onClick={() => onNavigate('manifesto')} style={{
            fontFamily: 'DM Sans, sans-serif', fontSize: 15, fontWeight: 400,
            background: 'transparent', color: 'rgba(255,255,255,0.6)',
            border: '1px solid rgba(255,255,255,0.15)', borderRadius: 4,
            padding: '12px 28px', cursor: 'pointer',
          }}>Ler manifesto</button>
        </div>
      </div>
    </section>
  );
}

// ── Products Grid ─────────────────────────────────────────────
function ProductCard({ logo, name, desc, tag, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? '#111' : '#0A0A0A',
        border: `1px solid ${hov ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: 4, padding: '28px 32px', cursor: 'pointer',
        transition: 'all 200ms ease', display: 'flex', flexDirection: 'column', gap: 16,
      }}>
      <img src={logo} style={{height: 28}} alt={name} />
      <p style={{fontFamily:'DM Sans, sans-serif', fontSize: 14, lineHeight: 1.6, color: 'rgba(255,255,255,0.5)', margin: 0}}>{desc}</p>
      <div style={{fontFamily:'Space Mono, monospace', fontSize: 10, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 'auto'}}>{tag}</div>
    </div>
  );
}

function ProductsSection({ onNavigate }) {
  const products = [
    { logo: '../../assets/logo-endurance.png', name: 'Endurance', desc: 'Coordenação e resposta em missões públicas críticas. Maior integração entre dados, equipes e protocolos.', tag: 'Coordenação · Missões Críticas' },
    { logo: '../../assets/logo-manto.png', name: 'Manto', desc: 'Plataforma de coordenação de serviços públicos de saúde. Gestão de saturação hospitalar e contingência.', tag: 'Saúde Pública · Hospitalar' },
    { logo: '../../assets/logo-mendel.png', name: 'Mendel', desc: 'IA e machine learning para pesquisa em genética e oncologia. Diagnósticos mais ágeis, decisões assertivas.', tag: 'Pesquisa · Medicina de Precisão' },
    { logo: '../../assets/logo-thoth.png', name: 'Thoth', desc: 'Plataforma educacional adaptativa para professores e estudantes, incluindo suporte a neurodivergentes.', tag: 'Educação · Inclusão' },
  ];
  return (
    <section style={{padding: '100px 48px', borderTop: '1px solid rgba(255,255,255,0.06)'}}>
      <div style={{marginBottom: 48}}>
        <div style={{fontFamily:'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 16}}>Produtos</div>
        <h2 style={{fontFamily:'Space Grotesk, sans-serif', fontSize: 36, fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', margin: 0}}>Soluções para o setor público.</h2>
      </div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12}}>
        {products.map(p => <ProductCard key={p.name} {...p} onClick={() => onNavigate('produto-' + p.name.toLowerCase())} />)}
      </div>
    </section>
  );
}

// ── Manifesto Section ─────────────────────────────────────────
function ManifestoSection() {
  const lines = [
    'Acreditamos que o maior desperdício de uma sociedade não é a falta de recursos.',
    'É a falta de coragem para reinventar sistemas que já não servem mais às pessoas.',
    'Tecnologia não é fim. É instrumento.',
    'Dados não são adorno. São direção.',
    'E disrupção não é barulho. É entrega concreta onde antes havia paralisia.',
  ];
  return (
    <section style={{padding: '120px 48px', borderTop: '1px solid rgba(255,255,255,0.06)', background: '#080808'}}>
      <div style={{maxWidth: 720}}>
        <div style={{fontFamily:'DM Sans, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: 48}}>Manifesto</div>
        {lines.map((l, i) => (
          <p key={i} style={{
            fontFamily: i % 3 === 2 ? 'Space Grotesk, sans-serif' : 'DM Sans, sans-serif',
            fontSize: i % 3 === 2 ? 22 : 17,
            fontWeight: i % 3 === 2 ? 600 : 300,
            lineHeight: 1.6, letterSpacing: i % 3 === 2 ? '-0.02em' : 0,
            color: i % 3 === 2 ? '#fff' : 'rgba(255,255,255,0.45)',
            marginBottom: 24,
          }}>{l}</p>
        ))}
        <div style={{fontFamily:'Space Grotesk, sans-serif', fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em', color: '#fff', marginTop: 40}}>Halrizon.</div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      padding: '48px', borderTop: '1px solid rgba(255,255,255,0.07)',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    }}>
      <img src="../../assets/logo-dark.png" style={{height: 18, opacity: 0.6}} alt="halrizon" />
      <div style={{fontFamily:'DM Sans, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.25)'}}>
        © 2025 Halrizon. Todos os direitos reservados.
      </div>
    </footer>
  );
}

Object.assign(window, { Nav, Hero, ProductsSection, ManifestoSection, Footer });
