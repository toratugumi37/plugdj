import YouTube from 'react-youtube'
import useRoomStore from '../../store/roomStore'

export default function Player() {
  const currentTrack = useRoomStore((s) => s.currentTrack)

  if (!currentTrack) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyIcon}>🎵</div>
        <p style={styles.emptyText}>재생 중인 곡이 없습니다</p>
        <p style={styles.emptyHint}>DJ가 되어 음악을 틀어보세요!</p>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <YouTube
        videoId={currentTrack.youtubeId}
        opts={{ width: '100%', height: '100%', playerVars: { autoplay: 1, modestbranding: 1, rel: 0 } }}
        style={{ width: '100%', height: '100%' }}
      />
      <div style={styles.info}>
        <div style={styles.infoLeft}>
          <span style={styles.nowPlaying}>▶ NOW PLAYING</span>
          <span style={styles.title}>{currentTrack.title}</span>
        </div>
        <span style={styles.dj}>🎧 {currentTrack.djUsername}</span>
      </div>
    </div>
  )
}

const styles = {
  container: { flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#000', minHeight: 0 },
  empty: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a1a', gap: 8, minHeight: 0 },
  emptyIcon: { fontSize: 56, animation: 'dance 1.2s ease-in-out infinite alternate' },
  emptyText: { color: '#888', fontSize: 15, fontWeight: 'bold' },
  emptyHint: { color: '#555', fontSize: 12 },
  info: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', backgroundColor: '#16213e', borderTop: '2px solid #0f3460', flexShrink: 0 },
  infoLeft: { display: 'flex', flexDirection: 'column', gap: 2 },
  nowPlaying: { fontSize: 9, color: '#e94560', fontWeight: 'bold', letterSpacing: 1 },
  title: { fontWeight: 'bold', color: '#fff', fontSize: 14 },
  dj: { color: '#e94560', fontSize: 13, fontWeight: 'bold' },
}

