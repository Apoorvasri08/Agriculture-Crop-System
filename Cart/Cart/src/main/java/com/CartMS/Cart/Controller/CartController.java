package com.CartMS.Cart.Controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.CartMS.Cart.Model.Cart;
import com.CartMS.Cart.Service.CartService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    @PostMapping("/{cartId}/add/{cropId}")
    public Cart addToCart(
            @PathVariable String cartId,
            @PathVariable String cropId,
            @RequestParam int quantity) {

        return cartService.addToCart(cartId, cropId, quantity);
    }

    @GetMapping("/{cartId}")
    public Cart viewCart(@PathVariable String cartId) {
        return cartService.getCart(cartId);
    }
}

