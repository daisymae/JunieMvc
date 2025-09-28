package com.cherylorcutt.juniemvc.repositories;

import com.cherylorcutt.juniemvc.entities.BeerOrder;
import com.cherylorcutt.juniemvc.entities.BeerOrderShipment;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class BeerOrderShipmentRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private BeerOrderRepository orderRepository;

    @Autowired
    private BeerOrderShipmentRepository shipmentRepository;

    @Test
    void saveAndFindByTrackingNumberAndListByOrder() {
        // given an order
        BeerOrder order = BeerOrder.builder().build();
        order = orderRepository.save(order);

        BeerOrderShipment shipment = BeerOrderShipment.builder()
                .beerOrder(order)
                .shipmentDate(LocalDate.now())
                .carrier("UPS")
                .trackingNumber("TRACK-123")
                .build();

        shipment = shipmentRepository.save(shipment);

        // when
        Optional<BeerOrderShipment> foundByTracking = shipmentRepository.findByTrackingNumber("TRACK-123");
        List<BeerOrderShipment> byOrder = shipmentRepository.findAllByBeerOrderId(order.getId());

        // then
        assertThat(foundByTracking).isPresent();
        assertThat(foundByTracking.get().getCarrier()).isEqualTo("UPS");
        assertThat(byOrder).hasSize(1);
        assertThat(byOrder.getFirst().getId()).isEqualTo(shipment.getId());
    }
}
