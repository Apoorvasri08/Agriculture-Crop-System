package com.CartMS.Cart.Service;

import java.util.ArrayList;

import org.springframework.stereotype.Service;

import com.CartMS.Cart.DTO.CropResponse;
import com.CartMS.Cart.FeignClient.CropClient;
import com.CartMS.Cart.Model.Cart;
import com.CartMS.Cart.Model.CartItem;
import com.CartMS.Cart.Repository.CartRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CropClient cropClient;

    @Override
    public Cart addToCart(String cartId, String cropId, int quantity) {

        // Fetch crop details from Crop Microservice
        CropResponse crop = cropClient.getCropById(cropId);

        Cart cart = cartRepository.findById(cartId)
                .orElse(new Cart(cartId, new ArrayList<>(), 0));

        CartItem item = new CartItem();
        item.setCropId(crop.getCropId());
        item.setCropName(crop.getName());
        item.setQuantity(quantity);
        item.setPrice(crop.getPrice());
        item.setTotal(quantity * crop.getPrice());

        cart.getItems().add(item);

        // Update grand total
        double total = cart.getItems().stream()
                .mapToDouble(CartItem::getTotal)
                .sum();
        cart.setGrandTotal(total);

        return cartRepository.save(cart);
    }

    @Override
    public Cart getCart(String cartId) {
        return cartRepository.findById(cartId)
                .orElseThrow(() -> new RuntimeException("Cart not found"));
    }
}

