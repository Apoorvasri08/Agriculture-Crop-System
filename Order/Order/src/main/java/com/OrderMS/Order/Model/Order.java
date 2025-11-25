package com.OrderMS.Order.Model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document
public class Order {

    @Id
    private String orderId;

    private String cartId;
    private Cart cartDetails;
    private double billingAmount;
}
