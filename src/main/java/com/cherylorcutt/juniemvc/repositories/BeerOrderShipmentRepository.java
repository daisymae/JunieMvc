package com.cherylorcutt.juniemvc.repositories;

import com.cherylorcutt.juniemvc.entities.BeerOrderShipment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BeerOrderShipmentRepository extends JpaRepository<BeerOrderShipment, Integer> {
    List<BeerOrderShipment> findAllByBeerOrderId(Integer beerOrderId);
    Optional<BeerOrderShipment> findByTrackingNumber(String trackingNumber);
}
