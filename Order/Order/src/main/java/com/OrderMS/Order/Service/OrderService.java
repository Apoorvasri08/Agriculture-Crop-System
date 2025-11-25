package com.OrderMS.Order.Service;

import com.OrderMS.Order.Model.Order;

public interface OrderService {
    Order placeOrder(String cartId);
}

