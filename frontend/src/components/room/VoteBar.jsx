import useRoomStore from '../../store/roomStore'

export default function VoteBar({ vote }) {
  const { wootCount, mehCount } = useRoomStore((s) => ({ wootCount: s.wootCount, mehCount: s.mehCount }))
  const total = wootCount + mehCount
  const wootPct = total > 0 ? Math.round((wootCount / total) * 100) : 50

  return (
    <div style={styles.container}>
      <button onClick={() => vote('WOOT')} style={styles.woot}>
        <span style={styles.voteIcon}>👍</span>
        <span style={styles.voteLabel}>Woot</span>
        {wootCount > 0 && <span style={styles.count}>{wootCount}</span>}
      </button>

      {total > 0 && (
        <div style={styles.barWrap}>
          <div style={{ ...styles.barFill, width: `${wootPct}%`, backgroundColor: '#27ae60' }} />
          <div style={{ ...styles.barFill, width: `${100 - wootPct}%`, backgroundColor: '#c0392b' }} />
        </div>
      )}

      <button onClick={() => vote('MEH')} style={styles.meh}>
        {mehCount > 0 && <span style={styles.count}>{mehCount}</span>}
        <span style={styles.voteLabel}>Meh</span>
        <span style={styles.voteIcon}>👎</span>
      </button>
    </div>
  )
}

const styles = {
  container: { display: 'flex', alignItems: 'center', gap: 12, padding: '8px 16px', backgroundColor: '#12172e', borderBottom: '1px solid #0f3460', flexShrink: 0 },
  woot: { display: 'flex', alignItems: 'center', gap: 6, padding: '6px 20px', backgroundColor: '#1d6340', color: '#fff', border: '1px solid #27ae60', borderRadius: 20, cursor: 'pointer', fontSize: 13, fontWeight: 'bold', transition: 'all 0.15s' },
  meh: { display: 'flex', alignItems: 'center', gap: 6, padding: '6px 20px', backgroundColor: '#5a1a1a', color: '#fff', border: '1px solid #c0392b', borderRadius: 20, cursor: 'pointer', fontSize: 13, fontWeight: 'bold', transition: 'all 0.15s' },
  voteIcon: { fontSize: 16 },
  voteLabel: { fontSize: 13 },
  count: { backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: 10, padding: '1px 7px', fontSize: 11, fontWeight: 'bold' },
  barWrap: { flex: 1, height: 6, borderRadius: 3, backgroundColor: '#0f3460', overflow: 'hidden', display: 'flex' },
  barFill: { height: '100%', transition: 'width 0.5s ease' },
}

