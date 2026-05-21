import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Landing() {
  const navigate = useNavigate()
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75
    }
  }, [])

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute', top: 0, left: 0,
          width: '100%', height: '100%',
          objectFit: 'cover', zIndex: 0
        }}
      >
        <source src="/3141208-uhd_3840_2160_25fps.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '100%',
        background: 'linear-gradient(135deg, rgba(2,8,24,0.85) 0%, rgba(7,2,24,0.75) 50%, rgba(2,8,24,0.9) 100%)',
        zIndex: 1
      }} />

      {/* Neon Grid Overlay */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '100%',
        backgroundImage: `
          linear-gradient(rgba(0,243,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,243,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        zIndex: 2
      }} />

      {/* Navbar */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '24px 60px', zIndex: 10
        }}
      >
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '22px', fontWeight: 900, color: '#00f3ff', textShadow: '0 0 20px rgba(0,243,255,0.5)' }}>
          SKILL<span style={{ color: '#7b2fff' }}>MATRIX</span>
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button className="btn-outline" onClick={() => navigate('/login')}>LOGIN</button>
          <button className="btn-primary" onClick={() => navigate('/register')}>GET STARTED</button>
        </div>
      </motion.nav>

      {/* Hero Content */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center', zIndex: 10, width: '90%', maxWidth: '900px'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '13px', letterSpacing: '6px',
            color: '#00f3ff', marginBottom: '24px',
            textTransform: 'uppercase'
          }}>
            — Cloud Based Assessment Platform —
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(36px, 7vw, 80px)',
            fontWeight: 900, lineHeight: 1.1,
            marginBottom: '24px',
            background: 'linear-gradient(135deg, #ffffff 0%, #00f3ff 50%, #7b2fff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          MASTER YOUR<br />SKILL MATRIX
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{
            fontSize: '18px', color: 'rgba(255,255,255,0.6)',
            marginBottom: '48px', lineHeight: 1.8,
            fontFamily: 'Rajdhani, sans-serif', fontWeight: 400
          }}
        >
          Assess your skills. Identify gaps. Track progress.<br />
          Get personalized recommendations powered by cloud intelligence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <button className="btn-primary" style={{ fontSize: '16px', padding: '16px 48px' }} onClick={() => navigate('/register')}>
            START ASSESSMENT
          </button>
          <button className="btn-outline" style={{ fontSize: '16px', padding: '16px 48px' }} onClick={() => navigate('/login')}>
            SIGN IN
          </button>
        </motion.div>
      </div>

      {/* Bottom Stats */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        style={{
          position: 'absolute', bottom: '40px', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', gap: '60px', zIndex: 10
        }}
      >
        {[['4+', 'Career Roles'], ['10+', 'Skill Areas'], ['Real-Time', 'Analytics']].map(([val, label]) => (
          <div key={label} style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '28px', fontWeight: 900, color: '#00f3ff', textShadow: '0 0 20px rgba(0,243,255,0.5)' }}>{val}</div>
            <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', letterSpacing: '2px', textTransform: 'uppercase' }}>{label}</div>
          </div>
        ))}
      </motion.div>

    </div>
  )
}