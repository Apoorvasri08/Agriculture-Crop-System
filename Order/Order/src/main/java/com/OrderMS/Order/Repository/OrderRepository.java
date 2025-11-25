package com.OrderMS.Order.Repository;

import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.OrderMS.Order.Model.Order;

@Repository
public interface OrderRepository extends MongoRepository<Order, String> {
}

