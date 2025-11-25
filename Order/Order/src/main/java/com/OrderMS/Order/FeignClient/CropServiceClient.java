package com.OrderMS.Order.FeignClient;


import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.OrderMS.Order.Model.Crop;


@FeignClient(name = "CROP-SERVICE",url = "http://localhost:8081")
public interface CropServiceClient {

    @GetMapping("/crops/{id}")
    Crop getCropById(@PathVariable String id);
}

