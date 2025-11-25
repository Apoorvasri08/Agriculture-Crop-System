package com.CartMS.Cart.Model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartItem {
    private String cropId;
    private String cropName;
    private int quantity;       // User wants to purchase
    private double price;       // Price per crop fetched from Crop MS
    private double total;
}

