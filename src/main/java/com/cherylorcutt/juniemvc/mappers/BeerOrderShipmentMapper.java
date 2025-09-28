package com.cherylorcutt.juniemvc.mappers;

import com.cherylorcutt.juniemvc.entities.BeerOrderShipment;
import com.cherylorcutt.juniemvc.models.BeerOrderShipmentDto;
import com.cherylorcutt.juniemvc.models.commands.CreateBeerOrderShipmentCommand;
import com.cherylorcutt.juniemvc.models.commands.UpdateBeerOrderShipmentCommand;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface BeerOrderShipmentMapper {

    @Mapping(target = "beerOrderId", source = "beerOrder.id")
    BeerOrderShipmentDto shipmentToDto(BeerOrderShipment shipment);

    // For creation, service will set BeerOrder association; mapper fills basic fields
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "version", ignore = true)
    @Mapping(target = "createdDate", ignore = true)
    @Mapping(target = "updateDate", ignore = true)
    @Mapping(target = "beerOrder", ignore = true)
    BeerOrderShipment createCommandToEntity(CreateBeerOrderShipmentCommand cmd);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(target = "beerOrder", ignore = true)
    void updateEntityFromCommand(UpdateBeerOrderShipmentCommand cmd, @MappingTarget BeerOrderShipment entity);
}
