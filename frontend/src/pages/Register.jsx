import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', form)
      login(res.data.user, res.data.token)
      navigate('/careers')
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    }
    setLoading(false)
  }

  return (
    <div style={{
      width: '100vw', height: '100vh',
      position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>

      {/* Background Image */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '100%',
        backgroundImage: 'url(/pexels-jakubzerdzicki-33349204.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        zIndex: 0
      }} />

      {/* Overlay */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '100%',
        background: 'linear-gradient(135deg, rgba(2,8,24,0.92) 0%, rgba(7,2,24,0.85) 100%)',
        zIndex: 1
      }} />

      {/* Grid */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '100%',
        backgroundImage: `
          linear-gradient(rgba(0,243,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,243,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px', zIndex: 2
      }} />

      {/* Register Card */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="glass-card"
        style={{
          position: 'relative', zIndex: 10,
          width: '100%', maxWidth: '440px',
          padding: '48px', margin: '20px',
          border: '1px solid rgba(0,243,255,0.2)',
          boxShadow: '0 0 60px rgba(0,243,255,0.1), 0 0 120px rgba(123,47,255,0.1)'
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '26px', fontWeight: 900, color: '#00f3ff', textShadow: '0 0 20px rgba(0,243,255,0.5)' }}>
            SKILL<span style={{ color: '#7b2fff' }}>MATRIX</span>
          </div>
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', letterSpacing: '4px', marginTop: '8px' }}>CREATE ACCOUNT</div>
        </div>

        {error && (
          <div style={{
            background: 'rgba(255,50,50,0.1)', border: '1px solid rgba(255,50,50,0.3)',
            borderRadius: '8px', padding: '12px', marginBottom: '20px',
            color: '#ff6b6b', fontSize: '14px', textAlign: 'center'
          }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {['name', 'email', 'password'].map((field) => (
            <div key={field}>
              <label style={{ fontSize: '12px', letterSpacing: '3px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', display: 'block', marginBottom: '8px', fontFamily: 'Orbitron, sans-serif' }}>
                {field}
              </label>
              <input
                type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                value={form[field]}
                onChange={e => setForm({ ...form, [field]: e.target.value })}
                required
                style={{
                  width: '100%', padding: '14px 16px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(0,243,255,0.2)',
                  borderRadius: '8px', color: '#ffffff',
                  fontSize: '15px', fontFamily: 'Rajdhani, sans-serif',
                  outline: 'none', transition: 'all 0.3s'
                }}
                onFocus={e => e.target.style.borderColor = '#00f3ff'}
                onBlur={e => e.target.style.borderColor = 'rgba(0,243,255,0.2)'}
              />
            </div>
          ))}

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ width: '100%', padding: '16px', fontSize: '15px', marginTop: '8px' }}
          >
            {loading ? 'CREATING ACCOUNT...' : 'REGISTER'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px', color: 'rgba(255,255,255,0.4)', fontSize: '14px' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#00f3ff', textDecoration: 'none', fontWeight: 600 }}>
            Login here
          </Link>
        </div>
      </motion.div>
    </div>
  )
}