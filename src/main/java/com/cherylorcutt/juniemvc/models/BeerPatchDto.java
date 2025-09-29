package com.cherylorcutt.juniemvc.models;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.math.BigDecimal;

/**
 * Patch DTO for Beer. All fields are optional and no validation constraints are applied.
 * Used for partial updates via HTTP PATCH.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class BeerPatchDto extends BaseEntityDto {

    private String beerName;
    private String beerStyle;
    private String upc;
    private String description;
    private BigDecimal price;
    private Integer quantityOnHand;
}
