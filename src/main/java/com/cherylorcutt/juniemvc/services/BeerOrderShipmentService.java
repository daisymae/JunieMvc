package com.cherylorcutt.juniemvc.services;

import com.cherylorcutt.juniemvc.models.BeerOrderShipmentDto;
import com.cherylorcutt.juniemvc.models.commands.CreateBeerOrderShipmentCommand;
import com.cherylorcutt.juniemvc.models.commands.UpdateBeerOrderShipmentCommand;

import java.util.List;
import java.util.Optional;

public interface BeerOrderShipmentService {
    BeerOrderShipmentDto create(CreateBeerOrderShipmentCommand cmd);
    Optional<BeerOrderShipmentDto> findById(Integer id);
    List<BeerOrderShipmentDto> listByOrder(Integer beerOrderId);
    BeerOrderShipmentDto update(UpdateBeerOrderShipmentCommand cmd);
    boolean deleteById(Integer id);
}
