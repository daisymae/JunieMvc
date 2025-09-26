package com.cherylorcutt.juniemvc.models;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.util.List;

/**
 * Data Transfer Object for BeerOrder operations
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class BeerOrderDto extends BaseEntityDto {
    private String orderStatus;
    private String orderStatusCallbackUrl;
    
    @NotNull(message = "Customer ID is required")
    private Integer customerId;
    
    @Valid
    private List<BeerOrderLineDto> beerOrderLines;
}