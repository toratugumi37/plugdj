package com.plugdj.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

public class PlaylistDto {

    @Getter @Setter
    public static class CreateRequest {
        @NotBlank
        private String name;
    }

    @Getter @Setter
    public static class PlaylistResponse {
        private Long id;
        private String name;
        private List<TrackResponse> tracks;

        public PlaylistResponse(Long id, String name, List<TrackResponse> tracks) {
            this.id = id;
            this.name = name;
            this.tracks = tracks;
        }
    }

    @Getter @Setter
    public static class AddTrackRequest {
        @NotBlank
        private String youtubeId;
        @NotBlank
        private String title;
        private String artist;
        private String thumbnailUrl;
        private int duration;
    }

    @Getter @Setter
    public static class TrackResponse {
        private Long id;
        private String youtubeId;
        private String title;
        private String artist;
        private String thumbnailUrl;
        private int duration;
        private int trackOrder;

        public TrackResponse(Long id, String youtubeId, String title, String artist,
                             String thumbnailUrl, int duration, int trackOrder) {
            this.id = id;
            this.youtubeId = youtubeId;
            this.title = title;
            this.artist = artist;
            this.thumbnailUrl = thumbnailUrl;
            this.duration = duration;
            this.trackOrder = trackOrder;
        }
    }
}
