package com.cherylorcutt.juniemvc.models.commands;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateBeerOrderShipmentCommand {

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
