package com.cherylorcutt.juniemvc.services;

import com.cherylorcutt.juniemvc.entities.BeerOrder;
import com.cherylorcutt.juniemvc.entities.BeerOrderShipment;
import com.cherylorcutt.juniemvc.exceptions.DuplicateResourceException;
import com.cherylorcutt.juniemvc.exceptions.OrderNotFoundException;
import com.cherylorcutt.juniemvc.exceptions.ShipmentNotFoundException;
import com.cherylorcutt.juniemvc.mappers.BeerOrderShipmentMapper;
import com.cherylorcutt.juniemvc.models.BeerOrderShipmentDto;
import com.cherylorcutt.juniemvc.models.commands.CreateBeerOrderShipmentCommand;
import com.cherylorcutt.juniemvc.models.commands.UpdateBeerOrderShipmentCommand;
import com.cherylorcutt.juniemvc.repositories.BeerOrderRepository;
import com.cherylorcutt.juniemvc.repositories.BeerOrderShipmentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
class BeerOrderShipmentServiceImpl implements BeerOrderShipmentService {

    private static final Logger log = LoggerFactory.getLogger(BeerOrderShipmentServiceImpl.class);

    private final BeerOrderShipmentRepository shipmentRepository;
    private final BeerOrderRepository orderRepository;
    private final BeerOrderShipmentMapper mapper;

    BeerOrderShipmentServiceImpl(BeerOrderShipmentRepository shipmentRepository,
                                 BeerOrderRepository orderRepository,
                                 BeerOrderShipmentMapper mapper) {
        this.shipmentRepository = shipmentRepository;
        this.orderRepository = orderRepository;
        this.mapper = mapper;
    }

    @Override
    @Transactional
    public BeerOrderShipmentDto create(CreateBeerOrderShipmentCommand cmd) {
        log.debug("Creating shipment for order {} with tracking {}", cmd.getBeerOrderId(), cmd.getTrackingNumber());
        // Unique tracking
        shipmentRepository.findByTrackingNumber(cmd.getTrackingNumber()).ifPresent(existing -> {
            throw new DuplicateResourceException("Shipment tracking number already exists: " + cmd.getTrackingNumber());
        });
        // Ensure order exists
        BeerOrder order = orderRepository.findById(cmd.getBeerOrderId())
                .orElseThrow(() -> new OrderNotFoundException(cmd.getBeerOrderId()));
        BeerOrderShipment entity = mapper.createCommandToEntity(cmd);
        entity.setBeerOrder(order);
        BeerOrderShipment saved = shipmentRepository.save(entity);
        return mapper.shipmentToDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<BeerOrderShipmentDto> findById(Integer id) {
        log.debug("Finding shipment by id {}", id);
        return shipmentRepository.findById(id).map(mapper::shipmentToDto);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BeerOrderShipmentDto> listByOrder(Integer beerOrderId) {
        log.debug("Listing shipments for order {}", beerOrderId);
        return shipmentRepository.findAllByBeerOrderId(beerOrderId).stream()
                .map(mapper::shipmentToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public BeerOrderShipmentDto update(UpdateBeerOrderShipmentCommand cmd) {
        log.debug("Updating shipment {}", cmd.getId());
        BeerOrderShipment entity = shipmentRepository.findById(cmd.getId())
                .orElseThrow(() -> new ShipmentNotFoundException(cmd.getId()));
        // If tracking number changes, ensure uniqueness
        if (cmd.getTrackingNumber() != null && !cmd.getTrackingNumber().equals(entity.getTrackingNumber())) {
            shipmentRepository.findByTrackingNumber(cmd.getTrackingNumber()).ifPresent(existing -> {
                throw new DuplicateResourceException("Shipment tracking number already exists: " + cmd.getTrackingNumber());
            });
        }
        mapper.updateEntityFromCommand(cmd, entity);
        BeerOrderShipment saved = shipmentRepository.save(entity);
        return mapper.shipmentToDto(saved);
    }

    @Override
    @Transactional
    public boolean deleteById(Integer id) {
        log.debug("Deleting shipment {}", id);
        if (shipmentRepository.existsById(id)) {
            shipmentRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
