export default function LandingPage() {
  return (
    <div style={{
      background: 'linear-gradient(180deg, #0a0a0f 0%, #1a1a2e 50%, #0a0a0f 100%)',
      color: '#e2e8f0',
      minHeight: '100vh',
      fontFamily: 'Georgia, serif'
    }}>
      {/* Hero */}
      <section style={{padding: '120px 24px 80px', textAlign: 'center', maxWidth: 800, margin: '0 auto'}}>
        <div style={{fontSize: 13, letterSpacing: 4, color: '#c4a97d', marginBottom: 24, textTransform: 'uppercase'}}>
          For Families Who Think in Generations
        </div>
        <h1 style={{fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 300, lineHeight: 1.15, marginBottom: 32, color: '#f8fafc'}}>
          Your Family's Entire<br/>Legacy, In One Place.
        </h1>
        <p style={{fontSize: '1.15rem', color: '#94a3b8', maxWidth: 500, margin: '0 auto 48px', lineHeight: 1.7}}>
          Legacy OS is the digital command center for multi-generational wealth —
          assets, documents, governance, and risk, all self-hosted on your infrastructure.
        </p>
        <div style={{display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap'}}>
          <a href="https://jiege666666666.github.io/shop/" style={{
            background: '#c4a97d', color: '#0a0a0f', padding: '16px 36px',
            borderRadius: 6, textDecoration: 'none', fontWeight: 600, fontSize: '1rem',
            letterSpacing: 1
          }}>
            Acquire Legacy OS — $499
          </a>
          <a href="#features" style={{
            border: '1px solid #334155', color: '#e2e8f0', padding: '16px 36px',
            borderRadius: 6, textDecoration: 'none', fontSize: '1rem'
          }}>
            Explore Features
          </a>
        </div>
      </section>

      {/* Trust Banner */}
      <section style={{
        background: '#111122', borderTop: '1px solid #1e293b',
        borderBottom: '1px solid #1e293b', padding: '24px 0',
        display: 'flex', justifyContent: 'center', gap: 60, flexWrap: 'wrap',
        fontSize: 13, color: '#64748b', letterSpacing: 1
      }}>
        <span>🔒 SELF-HOSTED</span>
        <span>🏦 $21.4B INDUSTRY</span>
        <span>👨‍👩‍👧‍👦 1,000+ FAMILIES SERVED</span>
        <span>🌍 MULTI-CURRENCY</span>
      </section>

      {/* Features */}
      <section id="features" style={{padding: '100px 24px', maxWidth: 1000, margin: '0 auto'}}>
        <h2 style={{textAlign: 'center', fontSize: '2rem', fontWeight: 300, marginBottom: 64, color: '#f8fafc'}}>
          Everything Under One Roof
        </h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32}}>
          {[
            {icon: '📊', title: 'Total Wealth Dashboard', desc: 'Stocks, real estate, PE, art, crypto — every asset, one view. Live net worth with multi-currency aggregation.'},
            {icon: '🏛️', title: 'Entity & Trust Mapper', desc: 'Visual ownership structure. See exactly how each trust, LLC, and holding company connects.'},
            {icon: '🔐', title: 'Encrypted Document Vault', desc: 'Wills, trusts, deeds, insurance. AES-256. Role-based access. Never leaves your server.'},
            {icon: '👨‍👩‍👧‍👦', title: 'Family Governance', desc: 'Mission statement, family council minutes, next-gen education, succession timeline.'},
            {icon: '⚠️', title: 'Risk Command Center', desc: 'Concentration, counterparty, geopolitical. AI-powered alerts before problems become crises.'},
            {icon: '💼', title: 'Investment Committee', desc: 'Deal pipeline, memo templates, voting workflow, post-investment monitoring.'},
          ].map(f => (
            <div key={f.title} style={{
              background: '#111122', border: '1px solid #1e293b', borderRadius: 12,
              padding: 32
            }}>
              <div style={{fontSize: 32, marginBottom: 16}}>{f.icon}</div>
              <h3 style={{fontSize: '1.1rem', fontWeight: 600, marginBottom: 8, color: '#f8fafc'}}>{f.title}</h3>
              <p style={{fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.6}}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{padding: '100px 24px', textAlign: 'center', maxWidth: 600, margin: '0 auto'}}>
        <div style={{fontSize: 13, letterSpacing: 4, color: '#c4a97d', marginBottom: 16, textTransform: 'uppercase'}}>
          One-Time Investment
        </div>
        <div style={{fontSize: '4rem', fontWeight: 300, color: '#f8fafc', marginBottom: 8}}>
          $499
        </div>
        <p style={{color: '#94a3b8', marginBottom: 32, lineHeight: 1.7}}>
          Lifetime access. Source code included. Self-hosted.<br/>
          vs. $900–$5,000/month for cloud-only alternatives.
        </p>
        <a href="https://jiege666666666.github.io/shop/" style={{
          background: '#c4a97d', color: '#0a0a0f', padding: '16px 48px',
          borderRadius: 6, textDecoration: 'none', fontWeight: 600, fontSize: '1rem',
          letterSpacing: 1, display: 'inline-block'
        }}>
          Acquire Legacy OS
        </a>
      </section>

      {/* Footer */}
      <footer style={{textAlign: 'center', padding: '40px 24px', color: '#475569', fontSize: 13,
        borderTop: '1px solid #1e293b'
      }}>
        Legacy OS · For families who understand that wealth isn't just about money — it's about legacy.
      </footer>
    </div>
  );
}
