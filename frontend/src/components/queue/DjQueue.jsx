import useRoomStore from '../../store/roomStore'
import DancingCharacter from '../room/DancingCharacter'
import useAuthStore from '../../store/authStore'

const MAX_SLOTS = 5

export default function DjQueue({ joinQueue, leaveQueue }) {
  const djQueue = useRoomStore((s) => s.djQueue)
  const currentTrack = useRoomStore((s) => s.currentTrack)
  const username = useAuthStore((s) => s.username)
  const isInQueue = djQueue.some((dj) => dj.username === username)
  const isPlaying = !!currentTrack

  const emptySlots = Math.max(0, MAX_SLOTS - djQueue.length)

  return (
    <div style={styles.stage}>
      <div style={styles.stageLabel}>🎤 STAGE</div>

      <div style={styles.slots}>
        {/* DJ 캐릭터들 */}
        {djQueue.slice(0, MAX_SLOTS).map((dj, i) => (
          <div key={dj.username} style={styles.slot}>
            <DancingCharacter
              username={dj.username}
              isPlaying={isPlaying}
              isCurrentDj={i === 0}
            />
          </div>
        ))}

        {/* 빈 슬롯 */}
        {Array.from({ length: emptySlots }).map((_, i) => (
          <div key={`empty-${i}`} style={styles.emptySlot}>
            {i === 0 && !isInQueue ? (
              <button onClick={joinQueue} style={styles.joinSlotBtn}>
                <span style={styles.plusIcon}>+</span>
                <span style={styles.joinText}>DJ 참가</span>
              </button>
            ) : (
              <div style={styles.emptyDot} />
            )}
          </div>
        ))}
      </div>

      {/* 하단 버튼 */}
      <div style={styles.queueActions}>
        <span style={styles.queueCount}>대기 {djQueue.length}명</span>
        {isInQueue ? (
          <button onClick={leaveQueue} style={styles.leaveBtn}>대기열 이탈</button>
        ) : (
          <button onClick={joinQueue} style={styles.joinBtn}>DJ 대기열 참가</button>
        )}
      </div>
    </div>
  )
}

const styles = {
  stage: { backgroundColor: '#0d1426', borderTop: '1px solid #0f3460', borderBottom: '1px solid #0f3460', padding: '10px 16px', flexShrink: 0 },
  stageLabel: { fontSize: 10, color: '#555', fontWeight: 'bold', letterSpacing: 2, marginBottom: 8 },
  slots: { display: 'flex', gap: 8, alignItems: 'flex-end', minHeight: 90 },
  slot: { display: 'flex', justifyContent: 'center' },
  emptySlot: { width: 72, display: 'flex', alignItems: 'center', justifyContent: 'center', height: 80 },
  emptyDot: { width: 40, height: 40, borderRadius: '50%', border: '2px dashed #1e3060', backgroundColor: 'rgba(15,52,96,0.2)' },
  joinSlotBtn: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, background: 'none', border: '2px dashed #e94560', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', width: 72, height: 80 },
  plusIcon: { fontSize: 22, color: '#e94560', lineHeight: 1, marginTop: 8 },
  joinText: { fontSize: 9, color: '#e94560', fontWeight: 'bold' },
  queueActions: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 },
  queueCount: { fontSize: 11, color: '#555' },
  joinBtn: { padding: '4px 14px', backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: 12, cursor: 'pointer', fontSize: 12, fontWeight: 'bold' },
  leaveBtn: { padding: '4px 14px', backgroundColor: 'transparent', color: '#e94560', border: '1px solid #e94560', borderRadius: 12, cursor: 'pointer', fontSize: 12 },
}

