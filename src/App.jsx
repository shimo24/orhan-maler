import React from 'react';
// Fotoğrafın src/assets/orhan.jpg konumunda olduğundan emin ol
import orhanImage from './assets/orhan.jpg';

function App() {
  const paintColors = [
    { name: 'Klassisk Hvid', hex: '#ffffff', type: 'Indendørs' },
    { name: 'Råhvid', hex: '#fdfcf0', type: 'Indendørs' },
    { name: 'Skifergrå', hex: '#7f8c8d', type: 'Udendørs' },
    { name: 'Nordisk Blå', hex: '#34495e', type: 'Special' },
    { name: 'Varm Sand', hex: '#f3e5ab', type: 'Stue' },
    { name: 'Antracit', hex: '#2c3e50', type: 'Facade' },
  ];

  const services = [
    { title: 'Indendørs maling', desc: 'Vi maler alt fra lofter til vægge med fokus på finish.' },
    { title: 'Udendørs maling', desc: 'Beskyttelse af dit træværk og facade mod det danske vejr.' },
    { title: 'Spartling & Filt', desc: 'Vi gør dine vægge helt klar og jævne før maling.' },
    { title: 'Erhvervsmaling', desc: 'Professionelle løsninger til kontorer og butikker.' },
  ];

  return (
    <div style={{ fontFamily: '"Inter", sans-serif', scrollBehavior: 'smooth', color: '#2d3436', backgroundColor: '#fff' }}>
      
      {/* 1. NAVIGATION */}
      <nav style={{
        position: 'fixed', top: 0, width: '100%', backgroundColor: 'rgba(255, 255, 255, 0.98)', 
        display: 'flex', justifyContent: 'space-between', padding: '18px 60px',
        boxShadow: '0 1px 10px rgba(0,0,0,0.05)', zIndex: 1000
      }}>
        <div style={{ fontWeight: '900', fontSize: '1.3rem', letterSpacing: '2px', color: '#1e272e' }}>
          ORHAN <span style={{ color: '#f1c40f' }}>MALER</span>
        </div>
        <ul style={{ display: 'flex', listStyle: 'none', gap: '35px', margin: 0, alignItems: 'center', fontSize: '0.85rem', fontWeight: '600' }}>
          <li><a href="#home" style={{ textDecoration: 'none', color: '#1e272e' }}>HJEM</a></li>
          <li><a href="#services" style={{ textDecoration: 'none', color: '#1e272e' }}>YDELSER</a></li>
          <li><a href="#farver" style={{ textDecoration: 'none', color: '#1e272e' }}>FARVER</a></li>
          <li><a href="#om-mig" style={{ textDecoration: 'none', color: '#1e272e' }}>OM MIG</a></li>
          <li><a href="#kontakt" style={{ 
            textDecoration: 'none', backgroundColor: '#1e272e', color: '#fff', 
            padding: '10px 22px', borderRadius: '4px' 
          }}>FÅ ET TILBUD</a></li>
        </ul>
      </nav>

      {/* 2. HERO SECTION */}
      <header id="home" style={{ 
        height: '100vh', 
        background: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=2031") center/cover',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '4rem', fontWeight: '800', marginBottom: '20px' }}>Professionelt Malerarbejde</h1>
        <p style={{ fontSize: '1.4rem', maxWidth: '700px', marginBottom: '40px', fontWeight: '300' }}>
          Vi forvandler dit hjem med kvalitet, præcision og nordisk stil.
        </p>
        <a href="#kontakt" style={{ 
          padding: '18px 45px', backgroundColor: '#f1c40f', color: '#1e272e', 
          textDecoration: 'none', fontWeight: 'bold', borderRadius: '50px', fontSize: '1.1rem',
          boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
        }}>Bestil et gratis besøg</a>
      </header>

      {/* 3. SERVICES SECTION */}
      <section id="services" style={{ padding: '120px 60px', backgroundColor: '#fff' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '60px', fontWeight: '800' }}>Vores Ekspertise</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', maxWidth: '1200px', margin: '0 auto' }}>
          {services.map((s, i) => (
            <div key={i} style={{ padding: '40px', borderRadius: '12px', backgroundColor: '#f8f9fa', borderBottom: '4px solid #f1c40f' }}>
              <h3 style={{ marginBottom: '15px' }}>{s.title}</h3>
              <p style={{ color: '#636e72', lineHeight: '1.6' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FARVER SECTION (Modernize Edilmiş) */}
      <section id="farver" style={{ padding: '120px 60px', backgroundColor: '#1e272e', color: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <h2 style={{ fontSize: '2.8rem', fontWeight: '700', marginBottom: '20px' }}>Populære Farvevalg</h2>
            <div style={{ width: '60px', height: '4px', backgroundColor: '#f1c40f', margin: '0 auto 20px' }}></div>
            <p style={{ opacity: 0.7, fontSize: '1.1rem' }}>Udforsk vores mest populære nuancer til dit næste projekt.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px' }}>
            {paintColors.map((color, index) => (
              <div key={index} 
                   style={{ cursor: 'pointer', transition: 'transform 0.3s ease' }}
                   onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                   onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ 
                  backgroundColor: color.hex, height: '240px', borderRadius: '16px', 
                  marginBottom: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                  display: 'flex', alignItems: 'flex-end', padding: '20px', position: 'relative', overflow: 'hidden'
                }}>
                  <span style={{ color: '#fff', fontSize: '0.7rem', fontWeight: 'bold', zIndex: 2, backgroundColor: 'rgba(0,0,0,0.2)', padding: '4px 8px', borderRadius: '4px' }}>
                    {color.hex.toUpperCase()}
                  </span>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <h4 style={{ margin: '0 0 8px 0', fontSize: '1.2rem', fontWeight: '600' }}>{color.name}</h4>
                  <div style={{ display: 'inline-block', fontSize: '0.75rem', color: '#f1c40f', border: '1px solid #f1c40f', padding: '2px 10px', borderRadius: '20px', textTransform: 'uppercase' }}>
                    {color.type}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OM MIG SECTION (Orhan Bey'in Fotoğrafı İle) */}
      <section id="om-mig" style={{ padding: '120px 60px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', gap: '80px', alignItems: 'center', flexWrap: 'wrap-reverse' }}>
          <div style={{ flex: '1.2', minWidth: '350px' }}>
            <h4 style={{ color: '#f1c40f', letterSpacing: '2px', marginBottom: '10px', fontSize: '0.9rem' }}>DIN LOKALE MALERMESTER</h4>
            <h2 style={{ fontSize: '2.8rem', marginBottom: '30px', fontWeight: '800' }}>Mød Orhan</h2>
            <p style={{ lineHeight: '1.8', color: '#636e72', fontSize: '1.1rem', marginBottom: '25px' }}>
              Jeg har mere end 15 års erfaring som maler i Danmark. Mit fokus har altid været det samme: 
              At levere et resultat, som både jeg og mine kunder kan være stolte af. 
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              {['Dansk Kvalitet', 'Fast Pris', 'Garanti på Alt', 'Ren Arbejdsplads'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: '#f1c40f', fontSize: '1.2rem' }}>✔</span>
                  <span style={{ fontWeight: '600' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ flex: '0.8', minWidth: '300px', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '20px', right: '-20px', width: '100%', height: '100%', border: '5px solid #f1c40f', borderRadius: '20px', zIndex: 1 }}></div>
            <img src={orhanImage} alt="Malermester Orhan" style={{ width: '100%', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', position: 'relative', zIndex: 2, display: 'block', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      {/* 6. KONTAKT SECTION */}
      <section id="kontakt" style={{ padding: '100px 60px', backgroundColor: '#f1c40f', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#1e272e', fontWeight: '800' }}>Klar til en forandring?</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: '#1e272e' }}>Ring direkte eller send en email for et uforpligtende tilbud.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap' }}>
          <div style={{ backgroundColor: '#1e272e', color: '#fff', padding: '30px 50px', borderRadius: '15px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', opacity: 0.7 }}>Ring til os</h4>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>+45 00 00 00 00</p>
          </div>
          <div style={{ backgroundColor: '#1e272e', color: '#fff', padding: '30px 50px', borderRadius: '15px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
            <h4 style={{ margin: '0 0 10px 0', opacity: 0.7 }}>Send en email</h4>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>info@orhanmaler.dk</p>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer style={{ padding: '60px', backgroundColor: '#1e272e', color: '#fff', textAlign: 'center' }}>
        <p style={{ opacity: 0.5, fontSize: '0.9rem' }}>© 2026 ORHAN MALERFIRMA - CVR: 12345678</p>
      </footer>
    </div>
  );
}

export default App;