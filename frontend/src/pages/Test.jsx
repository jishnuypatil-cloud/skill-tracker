import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

export default function Test() {
  const { role } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/questions/${encodeURIComponent(role)}`)
        setQuestions(res.data)
      } catch (err) {
        setError('Failed to load questions')
      }
      setLoading(false)
    }
    fetchQuestions()
  }, [role])

  const handleAnswer = (questionId, option) => {
    setAnswers({ ...answers, [questionId]: option })
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const res = await axios.post('http://localhost:5000/api/results/submit', {
        userId: user.id,
        role,
        answers,
        questions
      })
      navigate('/dashboard', { state: { result: res.data } })
    } catch (err) {
      setError('Failed to submit test')
    }
    setSubmitting(false)
  }

  if (loading) return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--dark-bg)' }}>
      <div style={{ fontFamily: 'Orbitron', color: '#00f3ff', fontSize: '18px', letterSpacing: '4px' }}>LOADING ASSESSMENT...</div>
    </div>
  )

  if (error) return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--dark-bg)' }}>
      <div style={{ fontFamily: 'Orbitron', color: '#ff6b6b', fontSize: '18px' }}>{error}</div>
    </div>
  )

  const question = questions[current]
  const progress = ((current + 1) / questions.length) * 100

  return (
    <div style={{ minHeight: '100vh', background: 'var(--dark-bg)', position: 'relative', overflow: 'hidden' }}>

      {/* Background blobs */}
      <div style={{ position: 'fixed', top: '-20%', right: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(0,243,255,0.06) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', bottom: '-20%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(123,47,255,0.06) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      {/* Grid */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: `linear-gradient(rgba(0,243,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,243,255,0.03) 1px, transparent 1px)`, backgroundSize: '50px 50px', pointerEvents: 'none' }} />

      {/* Navbar */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 60px', borderBottom: '1px solid rgba(0,243,255,0.1)' }}>
        <div style={{ fontFamily: 'Orbitron', fontSize: '22px', fontWeight: 900, color: '#00f3ff' }}>
          SKILL<span style={{ color: '#7b2fff' }}>MATRIX</span>
        </div>
        <div style={{ fontFamily: 'Orbitron', fontSize: '13px', color: 'rgba(255,255,255,0.5)', letterSpacing: '2px' }}>
          {role.toUpperCase()} ASSESSMENT
        </div>
      </nav>

      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '60px 20px' }}>

        {/* Progress Bar */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontFamily: 'Orbitron', fontSize: '12px', color: 'rgba(255,255,255,0.5)', letterSpacing: '2px' }}>
              QUESTION {current + 1} OF {questions.length}
            </span>
            <span style={{ fontFamily: 'Orbitron', fontSize: '12px', color: '#00f3ff' }}>
              {Math.round(progress)}%
            </span>
          </div>
          <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              style={{ height: '100%', background: 'linear-gradient(90deg, #00f3ff, #7b2fff)', borderRadius: '2px' }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
            className="glass-card"
            style={{ padding: '48px', marginBottom: '32px', border: '1px solid rgba(0,243,255,0.15)' }}
          >
            <div style={{ fontFamily: 'Orbitron', fontSize: '12px', color: '#00f3ff', letterSpacing: '3px', marginBottom: '20px' }}>
              SKILL: {question.skill.toUpperCase()}
            </div>
            <h2 style={{ fontFamily: 'Rajdhani', fontSize: '22px', fontWeight: 600, color: '#ffffff', lineHeight: 1.6, marginBottom: '36px' }}>
              {question.question}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {question.options.map((option, i) => {
                const isSelected = answers[question._id] === option
                return (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAnswer(question._id, option)}
                    style={{
                      padding: '16px 24px', textAlign: 'left',
                      background: isSelected ? 'rgba(0,243,255,0.1)' : 'rgba(255,255,255,0.03)',
                      border: isSelected ? '1px solid #00f3ff' : '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '10px', color: isSelected ? '#00f3ff' : 'rgba(255,255,255,0.7)',
                      fontSize: '16px', fontFamily: 'Rajdhani', cursor: 'pointer',
                      transition: 'all 0.2s',
                      boxShadow: isSelected ? '0 0 20px rgba(0,243,255,0.15)' : 'none'
                    }}
                  >
                    <span style={{ marginRight: '12px', fontFamily: 'Orbitron', fontSize: '12px', color: isSelected ? '#00f3ff' : 'rgba(255,255,255,0.3)' }}>
                      {String.fromCharCode(65 + i)}.
                    </span>
                    {option}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button
            className="btn-outline"
            onClick={() => setCurrent(current - 1)}
            disabled={current === 0}
            style={{ opacity: current === 0 ? 0.3 : 1 }}
          >
            ← PREV
          </button>

          {current < questions.length - 1 ? (
            <button
              className="btn-primary"
              onClick={() => setCurrent(current + 1)}
              disabled={!answers[question._id]}
              style={{ opacity: !answers[question._id] ? 0.5 : 1 }}
            >
              NEXT →
            </button>
          ) : (
            <button
              className="btn-primary"
              onClick={handleSubmit}
              disabled={submitting || Object.keys(answers).length < questions.length}
              style={{ opacity: Object.keys(answers).length < questions.length ? 0.5 : 1 }}
            >
              {submitting ? 'SUBMITTING...' : 'SUBMIT TEST'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}