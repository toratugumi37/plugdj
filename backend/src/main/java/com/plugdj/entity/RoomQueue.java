package com.plugdj.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "room_queue",
        uniqueConstraints = @UniqueConstraint(columnNames = {"room_id", "position"}))
@Getter @Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RoomQueue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "room_id", nullable = false)
    private Room room;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // DJ 대기열 순서
    private int position;

    @CreationTimestamp
    private LocalDateTime joinedAt;
}
