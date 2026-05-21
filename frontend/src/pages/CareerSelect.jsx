import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Tilt from 'react-parallax-tilt'
import { useAuth } from '../context/AuthContext'

const careers = [
  {
    role: 'Frontend Developer',
    icon: '⚡',
    description: 'HTML, CSS, JavaScript, React',
    color: '#00f3ff',
    skills: ['HTML', 'CSS', 'JavaScript', 'React']
  },
  {
    role: 'Data Analyst',
    icon: '📊',
    description: 'Python, SQL, Statistics',
    color: '#7b2fff',
    skills: ['Python', 'SQL', 'Statistics']
  },
  {
    role: 'Cloud Engineer',
    icon: '☁️',
    description: 'AWS, Linux, Networking',
    color: '#ff2cf4',
    skills: ['AWS', 'Linux', 'Networking']
  },
  {
    role: 'AI/ML Engineer',
    icon: '🤖',
    description: 'Python, ML, Deep Learning',
    color: '#00ff88',
    skills: ['Python', 'Machine Learning', 'Deep Learning']
  }
]

export default function CareerSelect() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--dark-bg)',
      position: 'relative', overflow: 'hidden'
    }}>

      {/* Animated Background Blobs */}
      <div style={{
        position: 'fixed', top: '-20%', left: '-10%',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(0,243,255,0.08) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'fixed', bottom: '-20%', right: '-10%',
        width: '600px', height: '600px',
        background: 'radial-gradient(circle, rgba(123,47,255,0.08) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none'
      }} />

      {/* Grid */}
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        backgroundImage: `
          linear-gradient(rgba(0,243,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,243,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px', pointerEvents: 'none'
      }} />

      {/* Navbar */}
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '24px 60px', borderBottom: '1px solid rgba(0,243,255,0.1)'
      }}>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '22px', fontWeight: 900, color: '#00f3ff' }}>
          SKILL<span style={{ color: '#7b2fff' }}>MATRIX</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Rajdhani', fontSize: '16px' }}>
            Welcome, <span style={{ color: '#00f3ff' }}>{user?.name}</span>
          </span>
          <button className="btn-outline" style={{ padding: '8px 20px', fontSize: '12px' }} onClick={() => { logout(); navigate('/') }}>
            LOGOUT
          </button>
        </div>
      </nav>

      {/* Content */}
      <div style={{ padding: '60px', maxWidth: '1200px', margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div style={{ fontFamily: 'Orbitron', fontSize: '13px', letterSpacing: '6px', color: '#00f3ff', marginBottom: '16px' }}>
            — SELECT YOUR PATH —
          </div>
          <h1 style={{
            fontFamily: 'Orbitron', fontSize: 'clamp(28px, 5vw, 52px)',
            fontWeight: 900, lineHeight: 1.2,
            background: 'linear-gradient(135deg, #ffffff 0%, #00f3ff 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            CHOOSE YOUR CAREER ROLE
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '17px', marginTop: '16px', fontFamily: 'Rajdhani' }}>
            Select a role to begin your skill assessment
          </p>
        </motion.div>

        {/* Career Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '28px'
        }}>
          {careers.map((career, i) => (
            <motion.div
              key={career.role}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} scale={1.03}>
                <div
                  onClick={() => navigate(`/test/${encodeURIComponent(career.role)}`)}
                  className="glass-card"
                  style={{
                    padding: '40px 32px', cursor: 'pointer',
                    border: `1px solid ${career.color}30`,
                    transition: 'all 0.3s ease',
                    position: 'relative', overflow: 'hidden'
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.border = `1px solid ${career.color}80`
                    e.currentTarget.style.boxShadow = `0 0 40px ${career.color}20`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.border = `1px solid ${career.color}30`
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {/* Glow top */}
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
                    background: `linear-gradient(90deg, transparent, ${career.color}, transparent)`
                  }} />

                  <div style={{ fontSize: '48px', marginBottom: '20px' }}>{career.icon}</div>

                  <h3 style={{
                    fontFamily: 'Orbitron', fontSize: '16px', fontWeight: 700,
                    color: career.color, marginBottom: '12px', letterSpacing: '1px'
                  }}>
                    {career.role}
                  </h3>

                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', marginBottom: '24px', fontFamily: 'Rajdhani' }}>
                    {career.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {career.skills.map(skill => (
                      <span key={skill} style={{
                        padding: '4px 12px', borderRadius: '20px', fontSize: '12px',
                        background: `${career.color}15`, border: `1px solid ${career.color}40`,
                        color: career.color, fontFamily: 'Orbitron', letterSpacing: '1px'
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div style={{
                    marginTop: '28px', display: 'flex', alignItems: 'center',
                    gap: '8px', color: career.color, fontSize: '13px',
                    fontFamily: 'Orbitron', letterSpacing: '2px'
                  }}>
                    START TEST <span>→</span>
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}