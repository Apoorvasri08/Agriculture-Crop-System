package com.CartMS.Cart.Repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.CartMS.Cart.Model.Cart;

@Repository
public interface CartRepository extends MongoRepository<Cart, String> {
}

