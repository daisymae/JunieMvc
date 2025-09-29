package com.cherylorcutt.juniemvc.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.ToString;
import lombok.experimental.SuperBuilder;
import lombok.Builder;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
@Entity
@ToString(exclude = "beerOrderLines")
@EqualsAndHashCode(of = {"id", "beerName"})
public class Beer extends BaseEntity {

    private String beerName;
    private String beerStyle;
    private String upc;
    private String description;
    private Integer quantityOnHand;
    private BigDecimal price;

    @OneToMany(mappedBy = "beer", fetch = FetchType.LAZY)
    @Builder.Default
    private Set<BeerOrderLine> beerOrderLines = new HashSet<>();
    
    // Helper method to manage bidirectional relationship
    public void addBeerOrderLine(BeerOrderLine beerOrderLine) {
        beerOrderLines.add(beerOrderLine);
        beerOrderLine.setBeer(this);
    }
}