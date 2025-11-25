package com.OrderMS.Order.FeignClient;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.OrderMS.Order.Model.Cart;


@FeignClient(name = "CART-SERVICE",url = "http://localhost:8082")
public interface CartServiceClient {

    @GetMapping("/cart/{cartId}")
    Cart getCart(@PathVariable String cartId);
}

