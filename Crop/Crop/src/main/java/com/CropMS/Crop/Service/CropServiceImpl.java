package com.CropMS.Crop.Service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import com.CropMS.Crop.DTO.CropRequestDto;
import com.CropMS.Crop.DTO.CropResponseDto;
import com.CropMS.Crop.Exception.CropNotFoundException;
import com.CropMS.Crop.Model.Crop;
import com.CropMS.Crop.Repository.CropRepository;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CropServiceImpl implements CropService {

    private final CropRepository cropRepository;

    private CropResponseDto toDto(Crop crop) {
        return CropResponseDto.builder()
                .cropId(crop.getCropId())
                .image(crop.getImage())
                .name(crop.getName())
                .quantity(crop.getQuantity())
                .price(crop.getPrice())
                .details(crop.getDetails())
                .build();
    }

    @Override
    public CropResponseDto addCrop(CropRequestDto dto) {
        Crop crop = Crop.builder()
                .image(dto.getImage())
                .name(dto.getName())
                .quantity(dto.getQuantity())
                .price(dto.getPrice())
                .details(dto.getDetails())
                .build();
        cropRepository.save(crop);
        return toDto(crop);
    }

    @Override
    public List<CropResponseDto> getAllCrops() {
        return cropRepository.findAll()
                .stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public CropResponseDto getCropById(String cropId) {
        Crop crop = cropRepository.findById(cropId)
                .orElseThrow(() -> new CropNotFoundException("Crop not found with id: " + cropId));
        return toDto(crop);
    }

    @Override
    public CropResponseDto updateCrop(String cropId, CropRequestDto dto) {
        Crop crop = cropRepository.findById(cropId)
                .orElseThrow(() -> new CropNotFoundException("Crop not found with id: " + cropId));

        crop.setImage(dto.getImage());
        crop.setName(dto.getName());
        crop.setQuantity(dto.getQuantity());
        crop.setPrice(dto.getPrice());
        crop.setDetails(dto.getDetails());

        cropRepository.save(crop);
        return toDto(crop);
    }

    @Override
    public String deleteCrop(String cropId) {
        if (!cropRepository.existsById(cropId)) {
            throw new CropNotFoundException("Crop not found with id: " + cropId);
        }
        cropRepository.deleteById(cropId);
        return "Crop deleted successfully!";
    }

}
