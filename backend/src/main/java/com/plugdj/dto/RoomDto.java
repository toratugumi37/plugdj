package com.plugdj.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

public class RoomDto {

    @Getter @Setter
    public static class CreateRequest {
        @NotBlank
        @Size(min = 2, max = 100)
        private String name;

        @Size(max = 300)
        private String description;

        private boolean isPrivate;
        private int maxDjs = 5;
    }

    @Getter @Setter
    public static class Response {
        private Long id;
        private String name;
        private String description;
        private String ownerUsername;
        private int maxDjs;
        private boolean isPrivate;

        public Response(Long id, String name, String description,
                        String ownerUsername, int maxDjs, boolean isPrivate) {
            this.id = id;
            this.name = name;
            this.description = description;
            this.ownerUsername = ownerUsername;
            this.maxDjs = maxDjs;
            this.isPrivate = isPrivate;
        }
    }
}
