import { useEffect, useRef, useCallback } from 'react'
import { Client } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import useAuthStore from '../store/authStore'
import useRoomStore from '../store/roomStore'

export default function useWebSocket(roomId) {
  const clientRef = useRef(null)
  const accessToken = useAuthStore((s) => s.accessToken)
  const { addMessage, setCurrentTrack, setVoteCounts, setDjQueue } = useRoomStore()

  useEffect(() => {
    if (!roomId) return

    const client = new Client({
      webSocketFactory: () => new SockJS('/ws'),
      connectHeaders: { Authorization: `Bearer ${accessToken}` },
      onConnect: () => {
        client.subscribe(`/topic/room/${roomId}/chat`, (frame) => {
          addMessage(JSON.parse(frame.body))
        })

        client.subscribe(`/topic/room/${roomId}/player`, (frame) => {
          setCurrentTrack(JSON.parse(frame.body))
        })

        client.subscribe(`/topic/room/${roomId}/vote`, (frame) => {
          const data = JSON.parse(frame.body)
          setVoteCounts(data.wootCount, data.mehCount)
        })

        client.subscribe(`/topic/room/${roomId}/queue`, (frame) => {
          setDjQueue(JSON.parse(frame.body))
        })
      },
      onDisconnect: () => console.log('WebSocket disconnected'),
    })

    client.activate()
    clientRef.current = client

    return () => client.deactivate()
  }, [roomId, accessToken])

  const sendChat = useCallback((content) => {
    clientRef.current?.publish({
      destination: `/app/room/${roomId}/chat.send`,
      body: JSON.stringify({ content }),
    })
  }, [roomId])

  const playTrack = useCallback((youtubeId, title) => {
    clientRef.current?.publish({
      destination: `/app/room/${roomId}/player.play`,
      body: JSON.stringify({ youtubeId, title }),
    })
  }, [roomId])

  const vote = useCallback((voteType) => {
    clientRef.current?.publish({
      destination: `/app/room/${roomId}/vote`,
      body: JSON.stringify({ voteType }),
    })
  }, [roomId])

  const joinQueue = useCallback(() => {
    clientRef.current?.publish({
      destination: `/app/room/${roomId}/queue.join`,
      body: '{}',
    })
  }, [roomId])

  const leaveQueue = useCallback(() => {
    clientRef.current?.publish({
      destination: `/app/room/${roomId}/queue.leave`,
      body: '{}',
    })
  }, [roomId])

  return { sendChat, playTrack, vote, joinQueue, leaveQueue }
}
