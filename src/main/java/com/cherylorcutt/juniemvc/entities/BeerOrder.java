package com.cherylorcutt.juniemvc.entities;

import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.SuperBuilder;

import java.util.HashSet;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@Entity
@ToString(exclude = {"customer", "beerOrderLines", "shipments"})
public class BeerOrder extends BaseEntity {

    @Enumerated(EnumType.STRING)
    private OrderStatus orderStatus;
    
    private String orderStatusCallbackUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    private Customer customer;

    @OneToMany(mappedBy = "beerOrder", cascade = CascadeType.ALL, fetch = FetchType.LAZY, orphanRemoval = true)
    @Builder.Default
    private Set<BeerOrderLine> beerOrderLines = new HashSet<>();

    @OneToMany(mappedBy = "beerOrder", fetch = FetchType.LAZY)
    @Builder.Default
    private Set<BeerOrderShipment> shipments = new HashSet<>();

    // Helper method to manage bidirectional relationship for order lines
    public void addBeerOrderLine(BeerOrderLine beerOrderLine) {
        beerOrderLines.add(beerOrderLine);
        beerOrderLine.setBeerOrder(this);
    }

    // Helper methods to manage bidirectional relationship for shipments
    public void addShipment(BeerOrderShipment shipment) {
        shipments.add(shipment);
        shipment.setBeerOrder(this);
    }

    public void removeShipment(BeerOrderShipment shipment) {
        shipments.remove(shipment);
        shipment.setBeerOrder(null);
    }
    
    // Order status enum
    public enum OrderStatus {
        NEW, PENDING, PROCESSING, COMPLETED, CANCELLED, DELIVERY_EXCEPTION
    }
}