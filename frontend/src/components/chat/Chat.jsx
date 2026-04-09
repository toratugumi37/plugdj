import { useState, useRef, useEffect } from 'react'
import useRoomStore from '../../store/roomStore'
import useAuthStore from '../../store/authStore'

export default function Chat({ sendChat }) {
  const messages = useRoomStore((s) => s.messages)
  const username = useAuthStore((s) => s.username)
  const [text, setText] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    sendChat(text.trim())
    setText('')
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.headerTitle}>💬 채팅</span>
        <span style={styles.headerCount}>{messages.length}개</span>
      </div>
      <div style={styles.messages}>
        {messages.length === 0 && (
          <div style={styles.empty}>아직 채팅이 없어요. 먼저 말을 걸어보세요! 👋</div>
        )}
        {messages.map((msg, i) => (
          <div key={i} style={{ ...styles.message, animation: 'slideUp 0.2s ease' }}>
            <span style={{ ...styles.msgUsername, color: msg.username === username ? '#e94560' : '#7fb3ff' }}>
              {msg.username}
            </span>
            <span style={styles.msgContent}>{msg.content}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="메시지 입력..."
          style={styles.input}
          maxLength={200}
        />
        <button type="submit" style={styles.sendBtn} disabled={!text.trim()}>→</button>
      </form>
    </div>
  )
}

const styles = {
  container: { display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#12172e' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderBottom: '1px solid #0f3460', flexShrink: 0 },
  headerTitle: { fontSize: 13, fontWeight: 'bold', color: '#fff' },
  headerCount: { fontSize: 11, color: '#555' },
  messages: { flex: 1, overflowY: 'auto', padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 },
  empty: { color: '#444', fontSize: 12, textAlign: 'center', marginTop: 20, lineHeight: 1.6 },
  message: { fontSize: 13, color: '#ddd', wordBreak: 'break-word', lineHeight: 1.5 },
  msgUsername: { fontWeight: 'bold', marginRight: 6 },
  msgContent: { color: '#ccc' },
  form: { display: 'flex', borderTop: '1px solid #0f3460', flexShrink: 0 },
  input: { flex: 1, padding: '10px 14px', backgroundColor: 'transparent', border: 'none', color: '#fff', outline: 'none', fontSize: 13 },
  sendBtn: { padding: '0 18px', backgroundColor: '#e94560', color: '#fff', border: 'none', cursor: 'pointer', fontSize: 18, fontWeight: 'bold', transition: 'opacity 0.15s', opacity: 1 },
}

