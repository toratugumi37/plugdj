import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getRoom } from '../api/room'
import useWebSocket from '../hooks/useWebSocket'
import useRoomStore from '../store/roomStore'
import useAuthStore from '../store/authStore'
import useAuth from '../hooks/useAuth'
import Player from '../components/player/Player'
import PlaylistPanel from '../components/player/PlaylistPanel'
import Chat from '../components/chat/Chat'
import VoteBar from '../components/room/VoteBar'
import DjQueue from '../components/queue/DjQueue'

export default function RoomPage() {
  const { roomId } = useParams()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const username = useAuthStore((s) => s.username)
  const { setRoom, resetRoom, currentRoom } = useRoomStore()
  const { sendChat, playTrack, vote, joinQueue, leaveQueue } = useWebSocket(roomId)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getRoom(roomId)
      .then((room) => { setRoom(room); setLoading(false) })
      .catch(() => navigate('/'))
    return () => resetRoom()
  }, [roomId])

  if (loading) return (
    <div style={styles.loading}>
      <div style={styles.loadingSpinner}>🎵</div>
      <p>룸 입장 중...</p>
    </div>
  )

  return (
    <div style={styles.root}>
      {/* ── 헤더 ── */}
      <header style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.backBtn}>← 홈</button>
        <div style={styles.headerCenter}>
          <span style={styles.roomName}>🎵 {currentRoom?.name}</span>
        </div>
        <div style={styles.headerRight}>
          <span style={styles.headerUser}>👤 {username}</span>
          <button onClick={logout} style={styles.logoutBtn}>로그아웃</button>
        </div>
      </header>

      {/* ── 메인 콘텐츠 ── */}
      <div style={styles.main}>
        {/* 좌측: 플레이어 + 무대 + 투표 */}
        <div style={styles.left}>
          <Player />
          <DjQueue joinQueue={joinQueue} leaveQueue={leaveQueue} />
          <VoteBar vote={vote} />
        </div>

        {/* 우측: 채팅 */}
        <div style={styles.right}>
          <Chat sendChat={sendChat} />
        </div>
      </div>

      {/* ── 하단: 플레이리스트 ── */}
      <div style={styles.bottom}>
        <PlaylistPanel playTrack={playTrack} />
      </div>
    </div>
  )
}

const styles = {
  root: { display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#1a1a2e', color: '#fff', overflow: 'hidden' },
  loading: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#1a1a2e', color: '#fff', gap: 16 },
  loadingSpinner: { fontSize: 48, animation: 'dance 0.6s ease-in-out infinite alternate' },

  header: { display: 'flex', alignItems: 'center', height: 50, padding: '0 16px', backgroundColor: '#16213e', borderBottom: '2px solid #0f3460', flexShrink: 0, gap: 12 },
  backBtn: { background: 'none', border: 'none', color: '#e94560', cursor: 'pointer', fontSize: 13, padding: '4px 8px', borderRadius: 4, flexShrink: 0 },
  headerCenter: { flex: 1, display: 'flex', justifyContent: 'center' },
  roomName: { fontWeight: 'bold', fontSize: 16, color: '#fff' },
  headerRight: { display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 },
  headerUser: { color: '#aaa', fontSize: 13 },
  logoutBtn: { padding: '4px 12px', backgroundColor: 'transparent', color: '#e94560', border: '1px solid #e94560', borderRadius: 4, cursor: 'pointer', fontSize: 12 },

  main: { display: 'flex', flex: 1, overflow: 'hidden' },
  left: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRight: '1px solid #0f3460' },
  right: { width: 300, display: 'flex', flexDirection: 'column', flexShrink: 0 },

  bottom: { height: 220, borderTop: '2px solid #0f3460', flexShrink: 0, backgroundColor: '#12172e' },
}

