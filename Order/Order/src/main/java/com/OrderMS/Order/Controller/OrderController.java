package com.OrderMS.Order.Controller;

import com.OrderMS.Order.Model.Order;
import com.OrderMS.Order.Service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/order")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping("/create/{cartId}")
    public Order createOrder(@PathVariable String cartId) {
        return orderService.placeOrder(cartId);
    }
}