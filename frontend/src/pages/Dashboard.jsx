import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts'
import { useAuth } from '../context/AuthContext'
import dashboardVideo from '../../12828950_1920_1080_25fps.mp4'

export default function Dashboard() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const result = state?.result

  const pageShell = {
    minHeight: '100vh',
    background: '#020816',
    position: 'relative',
    overflow: 'hidden',
    isolation: 'isolate'
  }

  const backgroundVideoStyle = {
    position: 'fixed',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: -3,
    filter: 'saturate(1.15) contrast(1.08)',
    transform: 'scale(1.02)'
  }

  const cinematicOverlayStyle = {
    position: 'fixed',
    inset: 0,
    background: 'linear-gradient(135deg, rgba(2,8,24,0.82) 0%, rgba(2,8,24,0.55) 42%, rgba(10,3,28,0.78) 100%)',
    zIndex: -2,
    pointerEvents: 'none'
  }

  const dashboardGlowStyle = {
    position: 'fixed',
    inset: 0,
    background: 'radial-gradient(circle at 20% 15%, rgba(0,243,255,0.18), transparent 32%), radial-gradient(circle at 86% 20%, rgba(255,44,244,0.13), transparent 30%), linear-gradient(rgba(0,243,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(0,243,255,0.035) 1px, transparent 1px)',
    backgroundSize: 'auto, auto, 52px 52px, 52px 52px',
    zIndex: -1,
    pointerEvents: 'none'
  }

  const glassPanelStyle = {
    background: 'linear-gradient(145deg, rgba(6,18,38,0.74), rgba(11,11,35,0.58))',
    backdropFilter: 'blur(18px)',
    boxShadow: '0 24px 80px rgba(0,0,0,0.34), inset 0 1px 0 rgba(255,255,255,0.08)'
  }

  if (!result) return (
    <div style={pageShell}>
      <video autoPlay muted loop playsInline style={backgroundVideoStyle}>
        <source src={dashboardVideo} type="video/mp4" />
      </video>
      <div style={cinematicOverlayStyle} />
      <div style={dashboardGlowStyle} />
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
      <div style={{ textAlign: 'center', ...glassPanelStyle, padding: '42px', borderRadius: '16px', border: '1px solid rgba(0,243,255,0.18)' }}>
        <div style={{ fontFamily: 'Orbitron', color: '#ff6b6b', fontSize: '18px', marginBottom: '20px' }}>NO RESULT DATA FOUND</div>
        <button className="btn-primary" onClick={() => navigate('/careers')}>TAKE A TEST</button>
      </div>
      </div>
    </div>
  )

  const { skillPercentages, totalScore, recommendations } = result
  const skillData = Object.entries(skillPercentages).map(([skill, score]) => ({ skill, score }))

  const getScoreColor = (score) => {
    if (score >= 70) return '#00ff88'
    if (score >= 50) return '#00f3ff'
    if (score >= 30) return '#ffaa00'
    return '#ff4444'
  }

  const getScoreLabel = (score) => {
    if (score >= 70) return 'STRONG'
    if (score >= 50) return 'MEDIUM'
    if (score >= 30) return 'WEAK'
    return 'CRITICAL'
  }

  return (
    <div style={pageShell}>

      {/* Background Video */}
      <video autoPlay muted loop playsInline style={backgroundVideoStyle}>
        <source src={dashboardVideo} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div style={cinematicOverlayStyle} />
      <div style={dashboardGlowStyle} />

      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 60px', borderBottom: '1px solid rgba(0,243,255,0.16)', background: 'rgba(2,8,24,0.36)', backdropFilter: 'blur(14px)', position: 'relative', zIndex: 10 }}>
        <div style={{ fontFamily: 'Orbitron', fontSize: '22px', fontWeight: 900, color: '#00f3ff' }}>
          SKILL<span style={{ color: '#7b2fff' }}>MATRIX</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <span style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Rajdhani', fontSize: '16px' }}>
            <span style={{ color: '#00f3ff' }}>{user?.name}</span>
          </span>
          <button className="btn-outline" style={{ padding: '8px 20px', fontSize: '12px' }} onClick={() => navigate('/careers')}>
            NEW TEST
          </button>
          <button className="btn-outline" style={{ padding: '8px 20px', fontSize: '12px' }} onClick={() => { logout(); navigate('/') }}>
            LOGOUT
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 40px', position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{ fontFamily: 'Orbitron', fontSize: '13px', letterSpacing: '6px', color: '#00f3ff', marginBottom: '16px' }}>— ASSESSMENT COMPLETE —</div>
          <h1 style={{ fontFamily: 'Orbitron', fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 900, background: 'linear-gradient(135deg, #ffffff 0%, #00f3ff 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            YOUR SKILL REPORT
          </h1>
        </motion.div>

        {/* Total Score */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card"
          style={{ ...glassPanelStyle, textAlign: 'center', padding: '48px', marginBottom: '40px', border: `1px solid ${getScoreColor(totalScore)}55` }}
        >
          <div style={{ fontFamily: 'Orbitron', fontSize: '13px', letterSpacing: '4px', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>OVERALL COMPETENCY SCORE</div>
          <div style={{ fontFamily: 'Orbitron', fontSize: 'clamp(60px, 10vw, 100px)', fontWeight: 900, color: getScoreColor(totalScore), textShadow: `0 0 40px ${getScoreColor(totalScore)}60`, lineHeight: 1 }}>
            {totalScore}%
          </div>
          <div style={{ fontFamily: 'Orbitron', fontSize: '16px', color: getScoreColor(totalScore), letterSpacing: '4px', marginTop: '12px' }}>
            {getScoreLabel(totalScore)}
          </div>
        </motion.div>

        {/* Charts Row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px', marginBottom: '40px' }}>

          {/* Radar Chart */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            className="glass-card" style={{ ...glassPanelStyle, padding: '32px', border: '1px solid rgba(0,243,255,0.22)' }}
          >
            <div style={{ fontFamily: 'Orbitron', fontSize: '13px', letterSpacing: '3px', color: '#00f3ff', marginBottom: '24px' }}>SKILL RADAR</div>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={skillData}>
                <PolarGrid stroke="rgba(0,243,255,0.15)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12, fontFamily: 'Rajdhani' }} />
                <Radar name="Score" dataKey="score" stroke="#00f3ff" fill="#00f3ff" fillOpacity={0.15} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.4 }}
            className="glass-card" style={{ ...glassPanelStyle, padding: '32px', border: '1px solid rgba(0,243,255,0.22)' }}
          >
            <div style={{ fontFamily: 'Orbitron', fontSize: '13px', letterSpacing: '3px', color: '#00f3ff', marginBottom: '24px' }}>SKILL BREAKDOWN</div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={skillData}>
                <XAxis dataKey="skill" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11, fontFamily: 'Rajdhani' }} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: 'rgba(2,8,24,0.95)', border: '1px solid rgba(0,243,255,0.3)', borderRadius: '8px', fontFamily: 'Rajdhani', color: '#fff' }} />
                <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                  {skillData.map((entry, index) => (
                    <Cell key={index} fill={getScoreColor(entry.score)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Skill Cards */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}
          className="glass-card" style={{ ...glassPanelStyle, padding: '32px', marginBottom: '40px', border: '1px solid rgba(0,243,255,0.22)' }}
        >
          <div style={{ fontFamily: 'Orbitron', fontSize: '13px', letterSpacing: '3px', color: '#00f3ff', marginBottom: '28px' }}>SKILL ANALYSIS</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            {skillData.map(({ skill, score }) => (
              <div key={skill} style={{ padding: '20px', background: 'rgba(2,8,24,0.5)', borderRadius: '12px', border: `1px solid ${getScoreColor(score)}38`, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontFamily: 'Orbitron', fontSize: '12px', color: 'rgba(255,255,255,0.7)', letterSpacing: '1px' }}>{skill}</span>
                  <span style={{ fontFamily: 'Orbitron', fontSize: '12px', color: getScoreColor(score) }}>{score}%</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    style={{ height: '100%', background: `linear-gradient(90deg, ${getScoreColor(score)}, ${getScoreColor(score)}99)`, borderRadius: '3px' }}
                  />
                </div>
                <div style={{ marginTop: '8px', fontFamily: 'Orbitron', fontSize: '10px', color: getScoreColor(score), letterSpacing: '2px' }}>
                  {getScoreLabel(score)}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recommendations */}
        {recommendations.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }}
            className="glass-card" style={{ ...glassPanelStyle, padding: '32px', border: '1px solid rgba(255,44,244,0.28)' }}
          >
            <div style={{ fontFamily: 'Orbitron', fontSize: '13px', letterSpacing: '3px', color: '#ff2cf4', marginBottom: '24px' }}>RECOMMENDATIONS</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {recommendations.map((rec, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.1 }}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '16px 20px', background: 'rgba(255,44,244,0.05)', borderRadius: '10px', border: '1px solid rgba(255,44,244,0.15)' }}
                >
                  <span style={{ color: '#ff2cf4', fontSize: '18px', marginTop: '2px' }}>⚡</span>
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'Rajdhani', fontSize: '16px', lineHeight: 1.5 }}>{rec}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Take Another Test */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          style={{ textAlign: 'center', marginTop: '48px' }}
        >
          <button className="btn-primary" style={{ fontSize: '16px', padding: '16px 48px' }} onClick={() => navigate('/careers')}>
            TAKE ANOTHER TEST
          </button>
        </motion.div>

      </div>
    </div>
  )
}
