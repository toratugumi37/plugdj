import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getRooms, createRoom } from '../api/room'
import useAuthStore from '../store/authStore'

export default function HomePage() {
  const { username, accessToken, logout } = useAuthStore()
  const navigate = useNavigate()
  const [rooms, setRooms] = useState([])
  const [newRoomName, setNewRoomName] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)

  const fetchRooms = () => {
    setLoading(true)
    getRooms().then(setRooms).catch(console.error).finally(() => setLoading(false))
  }

  useEffect(() => {
    fetchRooms()
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      const room = await createRoom({ name: newRoomName })
      navigate(`/room/${room.id}`)
    } catch (err) {
      alert(err.response?.data?.message || '룸 생성 실패')
    }
  }

  const handleRoomClick = (room) => {
    if (!accessToken) {
      navigate('/login')
      return
    }
    navigate(`/room/${room.id}`)
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.logo}>plug.dj</h1>
        <div style={styles.headerRight}>
          {accessToken ? (
            <>
              <span>{username}</span>
              <button onClick={logout} style={styles.logoutBtn}>로그아웃</button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')} style={styles.logoutBtn}>로그인</button>
              <button onClick={() => navigate('/register')} style={styles.createBtn}>회원가입</button>
            </>
          )}
        </div>
      </header>

      <main style={styles.main}>
        <div style={styles.titleRow}>
          <h2>공개 룸</h2>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={fetchRooms} style={styles.refreshBtn} disabled={loading}>
              {loading ? '...' : '🔄 새로고침'}
            </button>
            {accessToken && (
              <button onClick={() => setShowForm(!showForm)} style={styles.createBtn}>+ 룸 만들기</button>
            )}
          </div>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} style={styles.createForm}>
            <input
              placeholder="룸 이름"
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              style={styles.input}
              required
            />
            <button type="submit" style={styles.createBtn}>만들기</button>
          </form>
        )}

        <div style={styles.roomGrid}>
          {rooms.length === 0 && !loading && <p style={{ color: '#888' }}>아직 룸이 없어요. 첫 번째 룸을 만들어보세요!</p>}
          {rooms.map((room) => (
            <div key={room.id} style={styles.roomCard} onClick={() => handleRoomClick(room)}>
              <h3>{room.name}</h3>
              <p style={styles.roomDesc}>{room.description || '설명 없음'}</p>
              <small>by {room.ownerUsername}</small>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

const styles = {
  container: { backgroundColor: '#1a1a2e', minHeight: '100vh', color: '#fff' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', backgroundColor: '#16213e', borderBottom: '1px solid #0f3460' },
  logo: { margin: 0, color: '#e94560' },
  headerRight: { display: 'flex', alignItems: 'center', gap: 16 },
  logoutBtn: { padding: '6px 14px', backgroundColor: 'transparent', color: '#e94560', border: '1px solid #e94560', borderRadius: 4, cursor: 'pointer' },
  main: { padding: '32px' },
  titleRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  createBtn: { padding: '8px 16px', backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' },
  refreshBtn: { padding: '8px 16px', backgroundColor: 'transparent', color: '#e94560', border: '1px solid #e94560', borderRadius: 4, cursor: 'pointer' },
  createForm: { display: 'flex', gap: 12, marginBottom: 24 },
  input: { padding: '8px 12px', borderRadius: 4, border: '1px solid #444', backgroundColor: '#0f3460', color: '#fff', flex: 1 },
  roomGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 },
  roomCard: { backgroundColor: '#16213e', padding: 20, borderRadius: 8, cursor: 'pointer', border: '1px solid #0f3460', transition: 'border-color 0.2s' },
  roomDesc: { color: '#aaa', fontSize: 13 },
}
