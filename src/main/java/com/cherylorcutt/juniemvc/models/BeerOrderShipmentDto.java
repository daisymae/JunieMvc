package com.cherylorcutt.juniemvc.models;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public class BeerOrderShipmentDto extends BaseEntityDto {

    @NotNull
    private Integer beerOrderId;

    @NotNull
    private LocalDate shipmentDate;

    @NotBlank
    @Size(max = 100)
    private String carrier;

    @NotBlank
    @Size(max = 100)
    private String trackingNumber;
}
