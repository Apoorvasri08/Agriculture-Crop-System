package com.CropMS.Crop.Repository;


import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import com.CropMS.Crop.Model.Crop;

@Repository
public interface CropRepository extends MongoRepository<Crop, String> {
}

