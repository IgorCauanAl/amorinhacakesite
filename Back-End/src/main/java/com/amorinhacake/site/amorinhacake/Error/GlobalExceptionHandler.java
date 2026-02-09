package com.amorinhacake.site.amorinhacake.Exception;

import com.amorinhacake.site.amorinhacake.DTO.Error.ErrorResponseDTO;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(EmailAlreadyExistException.class)
    public ResponseEntity<ErrorResponseDTO> handleEmailAlreadyExists(EmailAlreadyExistException ex) {

        HttpStatus status = HttpStatus.BAD_REQUEST;

        ErrorResponseDTO errorResponse = new ErrorResponseDTO(
                status.value(),
                ex.getMessage()
        );


        return new ResponseEntity<>(errorResponse, status);
    }


    @ExceptionHandler(InvalidRecoveryCodeException.class)
    public ResponseEntity<ErrorResponseDTO> handleInvalidRecoveryCode(InvalidRecoveryCodeException ex) {

        HttpStatus status = HttpStatus.BAD_REQUEST;

        ErrorResponseDTO errorResponse = new ErrorResponseDTO(
                status.value(),
                ex.getMessage()
        );

        return new ResponseEntity<>(errorResponse, status);
    }






}