package com.OrderMS.Order.Model;

import lombok.Data;
import java.util.List;

@Data
public class Cart {
    private String cartId;
    private List<CartItem> items;
    private double totalPrice;
}