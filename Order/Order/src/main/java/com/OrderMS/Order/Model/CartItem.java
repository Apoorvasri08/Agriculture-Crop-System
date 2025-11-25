package com.OrderMS.Order.Model;

import lombok.Data;

@Data
public class CartItem {

    private String cropId;
    private String name;
    private double price;
    private int quantity;
}