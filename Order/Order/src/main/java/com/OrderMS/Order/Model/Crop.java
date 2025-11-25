package com.OrderMS.Order.Model;

import lombok.Data;

@Data
public class Crop {
    private String id;
    private String image;
    private String name;
    private int quantity;
    private double price;
    private String details;
}