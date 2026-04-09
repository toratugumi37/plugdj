import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

export default function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await login(email, password)
    } catch (err) {
      setError(err.response?.data?.message || '로그인 실패')
    }
  }

  return (
    <div style={styles.container}>
      <h1>plug.dj</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2>로그인</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>로그인</button>
        <p>계정이 없으신가요? <Link to="/register">회원가입</Link></p>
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
