package com.CropMS.Crop.Controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import com.CropMS.Crop.DTO.CropRequestDto;
import com.CropMS.Crop.DTO.CropResponseDto;
import com.CropMS.Crop.Service.CropService;

import java.util.List;

@RestController
@RequestMapping("/crops")
@RequiredArgsConstructor
public class CropController {

    private final CropService cropService;

    @PostMapping
    public CropResponseDto addCrop(@RequestBody CropRequestDto dto) {
        return cropService.addCrop(dto);
    }

    @GetMapping
    public List<CropResponseDto> getAllCrops() {
        return cropService.getAllCrops();
    }

    @GetMapping("/{id}")
    public CropResponseDto getCropById(@PathVariable String id) {
        return cropService.getCropById(id);
    }

    @PutMapping("/{id}")
    public CropResponseDto updateCrop(@PathVariable String id,
                                      @RequestBody CropRequestDto dto) {
        return cropService.updateCrop(id, dto);
    }

    @DeleteMapping("/{id}")
    public String deleteCrop(@PathVariable String id) {
        return cropService.deleteCrop(id);
    }
}
