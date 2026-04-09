package com.plugdj.repository;

import com.plugdj.entity.RoomQueue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface RoomQueueRepository extends JpaRepository<RoomQueue, Long> {
    List<RoomQueue> findAllByRoomIdOrderByPosition(Long roomId);
    Optional<RoomQueue> findByRoomIdAndUserId(Long roomId, Long userId);
    boolean existsByRoomIdAndUserId(Long roomId, Long userId);

    long countByRoomId(Long roomId);

    @Modifying
    @Query("DELETE FROM RoomQueue rq WHERE rq.room.id = :roomId AND rq.user.id = :userId")
    void deleteByRoomIdAndUserId(Long roomId, Long userId);
}
