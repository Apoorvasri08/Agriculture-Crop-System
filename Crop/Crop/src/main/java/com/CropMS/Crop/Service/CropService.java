package com.CropMS.Crop.Service;

import java.util.List;

import com.CropMS.Crop.DTO.CropRequestDto;
import com.CropMS.Crop.DTO.CropResponseDto;

public interface CropService {

    CropResponseDto addCrop(CropRequestDto dto);

    List<CropResponseDto> getAllCrops();

    CropResponseDto getCropById(String cropId);

    CropResponseDto updateCrop(String cropId, CropRequestDto dto);

    String deleteCrop(String cropId);
}
