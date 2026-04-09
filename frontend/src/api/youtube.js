export const searchYouTube = async (query) => {
  const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY
  if (!apiKey) return null

  const res = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=8&q=${encodeURIComponent(query)}&key=${apiKey}`
  )
  if (!res.ok) return []
  const data = await res.json()
  return data.items?.map((item) => ({
    youtubeId: item.id.videoId,
    title: item.snippet.title,
    thumbnail: item.snippet.thumbnails.default.url,
    channel: item.snippet.channelTitle,
  })) || []
}

export const fetchVideoInfo = async (urlOrId) => {
  let videoId = urlOrId.trim()
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /^([a-zA-Z0-9_-]{11})$/,
  ]
  for (const pattern of patterns) {
    const match = videoId.match(pattern)
    if (match) { videoId = match[1]; break }
  }
  try {
    const res = await fetch(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
    )
    if (!res.ok) return { youtubeId: videoId, title: videoId, thumbnail: null }
    const data = await res.json()
    return { youtubeId: videoId, title: data.title, thumbnail: data.thumbnail_url }
  } catch {
    return { youtubeId: videoId, title: videoId, thumbnail: null }
  }
}
