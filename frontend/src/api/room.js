import api from './axios'

export const getRooms = () => api.get('/rooms').then((r) => r.data)
export const getRoom = (roomId) => api.get(`/rooms/${roomId}`).then((r) => r.data)
export const createRoom = (data) => api.post('/rooms', data).then((r) => r.data)
