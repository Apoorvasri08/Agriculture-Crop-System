package com.CropMS.Crop.DTO;

import lombok.Data;

@Data
public class CropRequestDto {
    private String image;
    private String name;
    private int quantity;
    private double price;
    private String details;
}

