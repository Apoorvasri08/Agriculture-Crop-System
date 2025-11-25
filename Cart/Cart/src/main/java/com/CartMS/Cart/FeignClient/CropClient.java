package com.CartMS.Cart.FeignClient;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.CartMS.Cart.DTO.CropResponse;

@FeignClient(name = "CROP-SERVICE",url = "http://localhost:8081")
public interface CropClient {

    @GetMapping("/crops/{cropId}")
    CropResponse getCropById(@PathVariable String cropId);
}

