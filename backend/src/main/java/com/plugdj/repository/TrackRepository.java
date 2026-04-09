package com.plugdj.repository;

import com.plugdj.entity.Track;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TrackRepository extends JpaRepository<Track, Long> {
    List<Track> findAllByPlaylistIdOrderByTrackOrder(Long playlistId);
}
