package com.cherylorcutt.juniemvc.models;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.math.BigDecimal;

/**
 * Data Transfer Object for Beer operations
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class BeerDto extends BaseEntityDto {

    @NotBlank(message = "Beer name is required")
    private String beerName;

//    style of the beer: ALE, PALE ALE, IPA, etc.
    @NotBlank(message = "Beer style is required")
    private String beerStyle;

//    Universal Product Code (UPC) is a barcode standard for identifying products.
    @NotBlank(message = "UPC is required")
    private String upc;
    
    // Optional human-readable description of the beer
    private String description;
    
    @NotNull(message = "Price is required")
    @Positive(message = "Price must be positive")
    private BigDecimal price;
    
    @NotNull(message = "Quantity on hand is required")
    @PositiveOrZero(message = "Quantity on hand must be zero or positive")
    private Integer quantityOnHand;
}