package com.OrderMS.Order.Service;


import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.OrderMS.Order.FeignClient.CartServiceClient;
import com.OrderMS.Order.FeignClient.CropServiceClient;
import com.OrderMS.Order.Model.Cart;
import com.OrderMS.Order.Model.CartItem;
import com.OrderMS.Order.Model.Crop;
import com.OrderMS.Order.Model.Order;
import com.OrderMS.Order.Repository.OrderRepository;
@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final CartServiceClient cartClient;
    private final CropServiceClient cropClient;
    private final OrderRepository orderRepository;

    @Override
    public Order placeOrder(String cartId) {

        Cart cart = cartClient.getCart(cartId);

        // Correct total price calculation
        double totalPrice = 0;

        // Step 2: Enrich cart items with crop details and recalculate total
        for (CartItem item : cart.getItems()) {

            Crop crop = cropClient.getCropById(item.getCropId());

            item.setName(crop.getName());
            item.setPrice(crop.getPrice());

            // Correct price formula
            totalPrice += crop.getPrice() * item.getQuantity();
        }

        // STEP 3: Update cart total
        cart.setTotalPrice(totalPrice);

        // STEP 4: Billing = totalPrice + 500 delivery charge
        double billingAmount = totalPrice + 500;

        // STEP 5: Create Order object
        Order order = new Order();
        order.setCartId(cartId);
        order.setCartDetails(cart);
        order.setBillingAmount(billingAmount);

        return orderRepository.save(order);
    }
}