import { useEffect, useState, useRef } from 'react'
import { getPlaylists, createPlaylist, addTrack, deleteTrack } from '../../api/playlist'
import { searchYouTube, fetchVideoInfo } from '../../api/youtube'

export default function PlaylistPanel({ playTrack }) {
  const [playlists, setPlaylists] = useState([])
  const [selectedId, setSelectedId] = useState(null)
  const [showNewPlaylist, setShowNewPlaylist] = useState(false)
  const [newPlaylistName, setNewPlaylistName] = useState('')
  const [showAddTrack, setShowAddTrack] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [manualUrl, setManualUrl] = useState('')
  const [manualTitle, setManualTitle] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [isFetchingTitle, setIsFetchingTitle] = useState(false)
  const [hasYoutubeKey] = useState(!!import.meta.env.VITE_YOUTUBE_API_KEY)
  const searchTimeout = useRef(null)

  useEffect(() => {
    getPlaylists().then(setPlaylists).catch(console.error)
  }, [])

  const selected = playlists.find((p) => p.id === selectedId)

  /* ── 유튜브 검색 ── */
  const handleSearchChange = (e) => {
    const q = e.target.value
    setSearchQuery(q)
    clearTimeout(searchTimeout.current)
    if (!q.trim()) { setSearchResults([]); return }
    searchTimeout.current = setTimeout(async () => {
      setIsSearching(true)
      const results = await searchYouTube(q)
      setSearchResults(results || [])
      setIsSearching(false)
    }, 500)
  }

  /* ── URL/ID 붙여넣기 → 제목 자동완성 ── */
  const handleUrlBlur = async () => {
    if (!manualUrl.trim()) return
    setIsFetchingTitle(true)
    const info = await fetchVideoInfo(manualUrl)
    setManualTitle(info.title)
    setIsFetchingTitle(false)
  }

  /* ── 검색 결과 클릭으로 트랙 추가 ── */
  const handleAddFromSearch = async (result) => {
    if (!selectedId) { alert('플레이리스트를 먼저 선택하세요'); return }
    try {
      const track = await addTrack(selectedId, { youtubeId: result.youtubeId, title: result.title })
      setPlaylists((prev) =>
        prev.map((pl) => pl.id === selectedId ? { ...pl, tracks: [...pl.tracks, track] } : pl)
      )
      setSearchResults((prev) => prev.filter((r) => r.youtubeId !== result.youtubeId))
    } catch { alert('트랙 추가 실패') }
  }

  /* ── 수동 URL 추가 ── */
  const handleAddManual = async (e) => {
    e.preventDefault()
    if (!manualUrl.trim() || !manualTitle.trim()) return
    try {
      let videoId = manualUrl.trim()
      const match = videoId.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/)
      if (match) videoId = match[1]
      const track = await addTrack(selectedId, { youtubeId: videoId, title: manualTitle.trim() })
      setPlaylists((prev) =>
        prev.map((pl) => pl.id === selectedId ? { ...pl, tracks: [...pl.tracks, track] } : pl)
      )
      setManualUrl(''); setManualTitle(''); setShowAddTrack(false)
    } catch { alert('트랙 추가 실패') }
  }

  const handleCreatePlaylist = async (e) => {
    e.preventDefault()
    if (!newPlaylistName.trim()) return
    try {
      const pl = await createPlaylist(newPlaylistName.trim())
      setPlaylists((prev) => [...prev, pl])
      setSelectedId(pl.id)
      setNewPlaylistName(''); setShowNewPlaylist(false)
    } catch { alert('플레이리스트 생성 실패') }
  }

  const handleDeleteTrack = async (trackId) => {
    try {
      await deleteTrack(trackId)
      setPlaylists((prev) =>
        prev.map((pl) =>
          pl.id === selectedId ? { ...pl, tracks: pl.tracks.filter((t) => t.id !== trackId) } : pl
        )
      )
    } catch { alert('트랙 삭제 실패') }
  }

  return (
    <div style={styles.container}>
      {/* ── 왼쪽: 플레이리스트 목록 + 트랙 ── */}
      <div style={styles.left}>
        <div style={styles.plHeader}>
          <span style={styles.plTitle}>🎵 플레이리스트</span>
          <button onClick={() => setShowNewPlaylist(!showNewPlaylist)} style={styles.addBtn}>+ 새 목록</button>
        </div>

        {showNewPlaylist && (
          <form onSubmit={handleCreatePlaylist} style={styles.inlineForm}>
            <input placeholder="플레이리스트 이름" value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)} style={styles.input} autoFocus />
            <button type="submit" style={styles.confirmBtn}>✓</button>
          </form>
        )}

        <div style={styles.tabs}>
          {playlists.map((pl) => (
            <button key={pl.id} onClick={() => setSelectedId(pl.id)} style={{
              ...styles.tab,
              backgroundColor: pl.id === selectedId ? '#e94560' : 'transparent',
              color: pl.id === selectedId ? '#fff' : '#888',
              border: `1px solid ${pl.id === selectedId ? '#e94560' : '#1e3060'}`,
            }}>
              {pl.name}
            </button>
          ))}
          {playlists.length === 0 && <span style={styles.emptyHint}>+ 새 목록으로 시작하세요</span>}
        </div>

        {selected && (
          <div style={styles.trackList}>
            <div style={styles.trackHeader}>
              <span style={styles.trackCount}>{selected.tracks.length}곡</span>
              <button onClick={() => setShowAddTrack(!showAddTrack)} style={styles.addTrackBtn}>
                {showAddTrack ? '✕ 닫기' : '+ 곡 추가'}
              </button>
            </div>
            {selected.tracks.map((track) => (
              <div key={track.id} style={styles.trackItem}>
                <div style={styles.trackInfo} onClick={() => playTrack(track.youtubeId, track.title)}>
                  <span style={styles.trackTitle}>{track.title}</span>
                  <span style={styles.trackId}>{track.youtubeId}</span>
                </div>
                <div style={styles.trackActions}>
                  <button onClick={() => playTrack(track.youtubeId, track.title)} style={styles.playBtn}>▶</button>
                  <button onClick={() => handleDeleteTrack(track.id)} style={styles.deleteBtn}>✕</button>
                </div>
              </div>
            ))}
            {selected.tracks.length === 0 && <p style={styles.empty}>곡이 없어요. 오른쪽에서 검색해 추가하세요!</p>}
          </div>
        )}
      </div>

      {/* ── 오른쪽: YouTube 검색 / 추가 ── */}
      <div style={styles.right}>
        {hasYoutubeKey ? (
          <>
            <div style={styles.searchHeader}>🔍 YouTube 검색</div>
            <input
              placeholder="곡 제목, 아티스트 검색..."
              value={searchQuery}
              onChange={handleSearchChange}
              style={styles.searchInput}
            />
            {isSearching && <div style={styles.searching}>검색 중...</div>}
            <div style={styles.searchResults}>
              {searchResults.map((r) => (
                <div key={r.youtubeId} style={styles.searchItem}>
                  {r.thumbnail && <img src={r.thumbnail} alt="" style={styles.thumb} />}
                  <div style={styles.searchInfo}>
                    <span style={styles.searchTitle}>{r.title}</span>
                    <span style={styles.searchChannel}>{r.channel}</span>
                  </div>
                  <button onClick={() => handleAddFromSearch(r)} style={styles.addResultBtn}>+</button>
                </div>
              ))}
            </div>
          </>
        ) : null}

        {/* URL/ID 수동 추가 */}
        {showAddTrack && selected && (
          <form onSubmit={handleAddManual} style={styles.manualForm}>
            <div style={styles.searchHeader}>🔗 URL로 추가</div>
            <input
              placeholder="YouTube URL 또는 영상 ID"
              value={manualUrl}
              onChange={(e) => setManualUrl(e.target.value)}
              onBlur={handleUrlBlur}
              style={styles.input}
            />
            <input
              placeholder={isFetchingTitle ? '제목 불러오는 중...' : '곡 제목'}
              value={manualTitle}
              onChange={(e) => setManualTitle(e.target.value)}
              style={styles.input}
            />
            <button type="submit" style={{ ...styles.confirmBtn, width: '100%' }}>추가하기</button>
          </form>
        )}

        {!hasYoutubeKey && !showAddTrack && (
          <div style={styles.noKeyHint}>
            <p style={{ color: '#555', fontSize: 11, lineHeight: 1.6 }}>
              🔑 YouTube 검색을 사용하려면<br />
              <code style={{ color: '#888' }}>VITE_YOUTUBE_API_KEY</code>를<br />
              .env 파일에 추가하세요
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  container: { display: 'flex', height: '100%', overflow: 'hidden' },
  left: { flex: 1, display: 'flex', flexDirection: 'column', gap: 6, padding: '10px 12px', overflow: 'hidden', borderRight: '1px solid #1e3060' },
  right: { width: 280, display: 'flex', flexDirection: 'column', gap: 6, padding: '10px 12px', overflow: 'hidden' },

  plHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  plTitle: { color: '#e94560', fontWeight: 'bold', fontSize: 13 },
  addBtn: { padding: '3px 10px', backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 11, fontWeight: 'bold' },

  inlineForm: { display: 'flex', gap: 6 },
  input: { flex: 1, padding: '5px 8px', borderRadius: 4, border: '1px solid #1e3060', backgroundColor: '#0a0f20', color: '#fff', fontSize: 12, width: '100%', boxSizing: 'border-box' },
  confirmBtn: { padding: '5px 10px', backgroundColor: '#27ae60', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 12, whiteSpace: 'nowrap' },

  tabs: { display: 'flex', gap: 4, flexWrap: 'wrap', overflowY: 'auto', maxHeight: 42 },
  tab: { padding: '3px 10px', borderRadius: 12, cursor: 'pointer', fontSize: 11, transition: 'all 0.15s' },
  emptyHint: { color: '#444', fontSize: 11 },

  trackList: { flex: 1, display: 'flex', flexDirection: 'column', gap: 3, overflowY: 'auto' },
  trackHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 },
  trackCount: { color: '#555', fontSize: 11 },
  addTrackBtn: { padding: '3px 8px', backgroundColor: 'transparent', color: '#e94560', border: '1px solid #e94560', borderRadius: 4, cursor: 'pointer', fontSize: 11 },
  trackItem: { display: 'flex', alignItems: 'center', gap: 6, padding: '5px 6px', borderRadius: 4, backgroundColor: 'rgba(15,52,96,0.25)', cursor: 'pointer' },
  trackInfo: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  trackTitle: { fontSize: 12, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  trackId: { fontSize: 10, color: '#555' },
  trackActions: { display: 'flex', gap: 3, flexShrink: 0 },
  playBtn: { padding: '2px 8px', backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 11 },
  deleteBtn: { padding: '2px 6px', backgroundColor: 'transparent', color: '#555', border: 'none', cursor: 'pointer', fontSize: 11 },
  empty: { color: '#444', fontSize: 11, textAlign: 'center', padding: '8px 0' },

  searchHeader: { fontSize: 12, color: '#888', fontWeight: 'bold', flexShrink: 0 },
  searchInput: { padding: '6px 10px', borderRadius: 4, border: '1px solid #1e3060', backgroundColor: '#0a0f20', color: '#fff', fontSize: 12, width: '100%', boxSizing: 'border-box', outline: 'none' },
  searching: { color: '#555', fontSize: 11 },
  searchResults: { flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 },
  searchItem: { display: 'flex', alignItems: 'center', gap: 8, padding: 6, borderRadius: 4, backgroundColor: 'rgba(15,52,96,0.3)', cursor: 'pointer' },
  thumb: { width: 48, height: 34, borderRadius: 3, objectFit: 'cover', flexShrink: 0 },
  searchInfo: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', gap: 2 },
  searchTitle: { fontSize: 11, color: '#ddd', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  searchChannel: { fontSize: 10, color: '#666' },
  addResultBtn: { width: 24, height: 24, backgroundColor: '#e94560', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', fontSize: 16, flexShrink: 0 },

  manualForm: { display: 'flex', flexDirection: 'column', gap: 6 },
  noKeyHint: { display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, padding: 12 },
}

