package com.CartMS.Cart.Service;

import com.CartMS.Cart.Model.Cart;

public interface CartService {
    Cart addToCart(String cartId, String cropId, int quantity);
    Cart getCart(String cartId);
}

