import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function RegisterPage() {
  const { register } = useAuth()
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await register(form.username, form.email, form.password)
    } catch (err) {
      setError(err.response?.data?.message || '회원가입 실패')
    }
  }

  return (
    <div style={styles.container}>
      <h1>plug.dj</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>회원가입</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input name="username" placeholder="닉네임" value={form.username} onChange={handleChange} style={styles.input} required />
        <input name="email" type="email" placeholder="이메일" value={form.email} onChange={handleChange} style={styles.input} required />
        <input name="password" type="password" placeholder="비밀번호 (6자 이상)" value={form.password} onChange={handleChange} style={styles.input} required />
        <button type="submit" style={styles.button}>회원가입</button>
        <p>이미 계정이 있으신가요? <Link to="/login">로그인</Link></p>
      </form>
    </div>
  )
}

const styles = {
  container: { display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 80, backgroundColor: '#1a1a2e', minHeight: '100vh', color: '#fff' },
  form: { display: 'flex', flexDirection: 'column', gap: 12, width: 320, backgroundColor: '#16213e', padding: 32, borderRadius: 8 },
  input: { padding: '10px 14px', borderRadius: 4, border: '1px solid #444', backgroundColor: '#0f3460', color: '#fff', fontSize: 14 },
  button: { padding: '10px 0', backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 'bold' },
  error: { color: '#e94560', fontSize: 13 },
}
