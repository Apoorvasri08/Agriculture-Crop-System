package com.CropMS.Crop.DTO;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CropResponseDto {
    private String cropId;
    private String image;
    private String name;
    private int quantity;
    private double price;
    private String details;
}

