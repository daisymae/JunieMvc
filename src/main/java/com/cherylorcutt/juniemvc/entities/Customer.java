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
@ToString(exclude = "beerOrders")
public class Customer extends BaseEntity {

    @Column(nullable = false)
    private String name;

    private String email;

    private String phoneNumber;

    @Column(nullable = false)
    private String addressLine1;

    private String addressLine2;

    @Column(nullable = false)
    private String city;

    @Column(nullable = false)
    private String state;

    @Column(nullable = false)
    private String zipCode;

    @OneToMany(mappedBy = "customer", fetch = FetchType.LAZY)
    @Builder.Default
    private Set<BeerOrder> beerOrders = new HashSet<>();

    // Helper method to manage bidirectional relationship
    public void addBeerOrder(BeerOrder beerOrder) {
        beerOrders.add(beerOrder);
        beerOrder.setCustomer(this);
    }
}