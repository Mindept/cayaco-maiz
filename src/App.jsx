// src/App.jsx
import { useEffect } from 'react';
import Particles from './Particles';
import cayacoCan from './assets/lata-flot.png';

function App() {
  useEffect(() => {
    document.body.style.margin = '0';
    document.body.style.overflowX = 'hidden';
  }, []);

  return (
    <div style={{
      position: 'relative',
      color: '#000',
       width: '100%', 
       height: '100%',
       backgroundColor: '#a8e063' ,
    }}>
      {/* Burbujas mágicas */}
      <Particles
        particleCount={2500}
        particleSpread={8}
        speed={0.08}
        particleColors={['#000', '#f5e9a6', '#f5e9a6']}
        particleBaseSize={60}
        moveParticlesOnHover={true}
        alphaParticles={true}
        disableRotation={false}
        sizeRandomness={1}
      />

      <div style={{
        position: 'relative',
        zIndex: 10,
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '120px 5%',
        display: 'grid',
        gridTemplateColumns: '1.3fr 1fr',
        gap: '80px',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{
            fontSize: '7.5rem',
            fontWeight: 900,
            lineHeight: '0.88',
            letterSpacing: '-5px',
            textTransform: 'uppercase',
            margin: 0
          }}>
            Esto<br />
            Tenía que ser<br />
            <span style={{ fontSize: '8.5rem' }}>Cayaco</span>
          </h1>

          <p style={{ fontSize: '1.6rem', lineHeight: '1.6', margin: '40px 0', maxWidth: '620px' }}>
            De un error nació esta cerveza, una casualidad que nos recuerda que lo mejor de este camino siempre ha sido disfrutarlo...
          </p>

          <div style={{ display: 'flex', gap: '80px', marginTop: '50px', flexWrap: 'wrap' }}>
            <div>
              <h3 style={{ opacity: 0.9 }}>MALTAS</h3>
              <p style={{ fontSize: '1.9rem', fontWeight: 'bold', marginTop: '8px' }}>
                Pilsen, Carapils,<br />Carahell y Maíz<br />Cacahuazintle
              </p>
            </div>
            <div>
              <h3 style={{ opacity: 0.9 }}>LÚPULOS</h3>
              <p style={{ fontSize: '1.9rem', fontWeight: 'bold', marginTop: '8px' }}>
                H. Magnum<br />y Saphir
              </p>
            </div>
          </div>

          <div style={{ marginTop: '80px', fontSize: '6rem', fontWeight: 900 }}>
            3.8% ABV 17 IBU’S
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <img 
            src={cayacoCan} 
            alt="Cayaco Lager"
            style={{
              maxWidth: '440px',
              filter: 'drop-shadow(40px 50px 60px rgba(0,0,0,0.4))',
              animation: 'float 6s ease-in-out infinite'
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(3deg); }
        }
      `}</style>
    </div>
  );
}

export default App;