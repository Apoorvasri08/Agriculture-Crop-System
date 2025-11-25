package com.CartMS.Cart.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CropResponse {
    private String cropId;
    private String image;
    private String name;
    private int quantity;
    private double price;
    private String details;
}

