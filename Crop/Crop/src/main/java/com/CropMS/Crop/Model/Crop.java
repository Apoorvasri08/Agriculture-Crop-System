package com.CropMS.Crop.Model;


import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "crop")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Crop {

    @Id
    private String cropId;

    private String image;
    private String name;
    private int quantity;
    private double price;
    private String details;

}

