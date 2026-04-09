const AVATAR_EMOJIS = ['🧑', '👦', '👧', '🧒', '👨', '👩', '🧔', '👱']
const BODY_COLORS = ['#e94560', '#3498db', '#27ae60', '#e67e22', '#9b59b6', '#1abc9c', '#e91e63', '#ff5722']

function getIndex(username) {
  return Math.abs((username || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0))
}

export default function DancingCharacter({ username, isPlaying, isCurrentDj }) {
  const idx = getIndex(username)
  const color = BODY_COLORS[idx % BODY_COLORS.length]
  const emoji = AVATAR_EMOJIS[idx % AVATAR_EMOJIS.length]

  return (
    <div style={styles.wrapper}>
      <div style={{ animation: isPlaying ? 'dance 0.55s ease-in-out infinite alternate' : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* Head */}
        <div style={{
          ...styles.head, backgroundColor: color,
          animation: isCurrentDj && isPlaying ? 'glow 0.8s ease-in-out infinite alternate' : 'none',
        }}>
          <span style={{ fontSize: 18, lineHeight: 1 }}>{emoji}</span>
        </div>

        {/* Arms + Body */}
        <div style={styles.bodyRow}>
          <div style={{
            ...styles.arm, transformOrigin: 'top right',
            animation: isPlaying ? 'armSwingLeft 0.55s ease-in-out infinite alternate' : 'none',
            transform: 'rotate(-20deg)',
          }} />
          <div style={{ ...styles.body, backgroundColor: color }} />
          <div style={{
            ...styles.arm, transformOrigin: 'top left',
            animation: isPlaying ? 'armSwingRight 0.55s ease-in-out infinite alternate' : 'none',
            transform: 'rotate(20deg)',
          }} />
        </div>

        {/* Legs */}
        <div style={styles.legsRow}>
          <div style={{
            ...styles.leg, backgroundColor: color, transformOrigin: 'top center',
            animation: isPlaying ? 'legSwingLeft 0.55s ease-in-out infinite alternate' : 'none',
          }} />
          <div style={{
            ...styles.leg, backgroundColor: color, transformOrigin: 'top center',
            animation: isPlaying ? 'legSwingRight 0.55s ease-in-out infinite alternate' : 'none',
          }} />
        </div>
      </div>

      {isCurrentDj && <div style={styles.badge}>🎧 ON AIR</div>}
      <span style={{ ...styles.name, color: isCurrentDj ? '#ffd700' : '#bbb' }}>{username}</span>
    </div>
  )
}

const styles = {
  wrapper: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: 72, userSelect: 'none' },
  head: { width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(255,255,255,0.2)' },
  bodyRow: { display: 'flex', alignItems: 'center', marginTop: 2 },
  body: { width: 16, height: 22, borderRadius: 4 },
  arm: { width: 12, height: 4, backgroundColor: '#aaa', borderRadius: 2 },
  legsRow: { display: 'flex', gap: 4, marginTop: 2 },
  leg: { width: 7, height: 18, borderRadius: 3 },
  badge: { fontSize: 9, color: '#ffd700', fontWeight: 'bold', letterSpacing: 0.5 },
  name: { fontSize: 11, textAlign: 'center', maxWidth: 72, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
}
