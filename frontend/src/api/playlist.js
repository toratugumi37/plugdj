import api from './axios'

export const getPlaylists = () => api.get('/playlists').then((r) => r.data)
export const createPlaylist = (name) => api.post('/playlists', { name }).then((r) => r.data)
export const addTrack = (playlistId, track) =>
  api.post(`/playlists/${playlistId}/tracks`, track).then((r) => r.data)
export const deleteTrack = (trackId) =>
  api.delete(`/playlists/tracks/${trackId}`)
