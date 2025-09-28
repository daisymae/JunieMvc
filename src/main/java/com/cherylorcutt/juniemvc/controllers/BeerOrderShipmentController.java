package com.cherylorcutt.juniemvc.controllers;

import com.cherylorcutt.juniemvc.models.BeerOrderShipmentDto;
import com.cherylorcutt.juniemvc.models.commands.CreateBeerOrderShipmentCommand;
import com.cherylorcutt.juniemvc.models.commands.UpdateBeerOrderShipmentCommand;
import com.cherylorcutt.juniemvc.services.BeerOrderShipmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1")
class BeerOrderShipmentController {

    private final BeerOrderShipmentService shipmentService;

    BeerOrderShipmentController(BeerOrderShipmentService shipmentService) {
        this.shipmentService = shipmentService;
    }

    @PostMapping("/orders/{orderId}/shipments")
    @ResponseStatus(HttpStatus.CREATED)
    BeerOrderShipmentDto create(@PathVariable Integer orderId,
                                @Valid @RequestBody CreateShipmentRequest request) {
        CreateBeerOrderShipmentCommand cmd = CreateBeerOrderShipmentCommand.builder()
                .beerOrderId(orderId)
                .shipmentDate(request.shipmentDate())
                .carrier(request.carrier())
                .trackingNumber(request.trackingNumber())
                .build();
        return shipmentService.create(cmd);
    }

    @GetMapping("/orders/{orderId}/shipments")
    List<BeerOrderShipmentDto> listByOrder(@PathVariable Integer orderId) {
        return shipmentService.listByOrder(orderId);
    }

    @GetMapping("/shipments/{id}")
    ResponseEntity<BeerOrderShipmentDto> getById(@PathVariable Integer id) {
        Optional<BeerOrderShipmentDto> dto = shipmentService.findById(id);
        return dto.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/shipments/{id}")
    ResponseEntity<BeerOrderShipmentDto> update(@PathVariable Integer id,
                                                @Valid @RequestBody UpdateShipmentRequest request) {
        UpdateBeerOrderShipmentCommand cmd = UpdateBeerOrderShipmentCommand.builder()
                .id(id)
                .shipmentDate(request.shipmentDate())
                .carrier(request.carrier())
                .trackingNumber(request.trackingNumber())
                .build();
        BeerOrderShipmentDto updated = shipmentService.update(cmd);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/shipments/{id}")
    ResponseEntity<Void> delete(@PathVariable Integer id) {
        boolean deleted = shipmentService.deleteById(id);
        if (deleted) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Request DTOs (records) for web layer separation and validation
    static record CreateShipmentRequest(
            @jakarta.validation.constraints.NotNull java.time.LocalDate shipmentDate,
            @jakarta.validation.constraints.NotBlank String carrier,
            @jakarta.validation.constraints.NotBlank String trackingNumber) {}

    static record UpdateShipmentRequest(
            @jakarta.validation.constraints.NotNull java.time.LocalDate shipmentDate,
            @jakarta.validation.constraints.NotBlank String carrier,
            @jakarta.validation.constraints.NotBlank String trackingNumber) {}
}
