package com.CropMS.Crop.Exception;

import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(CropNotFoundException.class)
    public ApiError handleCropNotFound(CropNotFoundException ex) {
        return new ApiError(
                ex.getMessage(),
                LocalDateTime.now().toString()
        );
    }
}
