package com.amorinhacake.site.amorinhacake.DTO.Error;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ErrorResponseDTO {
    private final int status;
    private final String message;

    public ErrorResponseDTO(int status, String message) {
        this.status = status;
        this.message = message;
    }


    public int getStatus() { return status; }
    public String getMessage() { return message; }
}