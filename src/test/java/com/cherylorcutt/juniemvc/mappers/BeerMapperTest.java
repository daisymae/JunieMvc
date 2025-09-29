package com.cherylorcutt.juniemvc.mappers;

import com.cherylorcutt.juniemvc.entities.Beer;
import com.cherylorcutt.juniemvc.models.BeerPatchDto;
import org.junit.jupiter.api.Test;
import org.mapstruct.factory.Mappers;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

class BeerMapperTest {

    private final BeerMapper mapper = Mappers.getMapper(BeerMapper.class);

    @Test
    void updateBeerFromPatch_IgnoresNullsAndUpdatesNonNulls() {
        // given existing entity
        Beer beer = Beer.builder()
                .id(10)
                .beerName("Original")
                .beerStyle("IPA")
                .upc("123")
                .description("Desc")
                .price(new BigDecimal("9.99"))
                .quantityOnHand(5)
                .build();

        // patch: change name and price, leave others null
        BeerPatchDto patch = BeerPatchDto.builder()
                .beerName("New Name")
                .price(new BigDecimal("10.49"))
                .build();

        // when
        mapper.updateBeerFromPatch(patch, beer);

        // then
        assertThat(beer.getBeerName()).isEqualTo("New Name");
        assertThat(beer.getPrice()).isEqualByComparingTo("10.49");
        // unchanged fields
        assertThat(beer.getBeerStyle()).isEqualTo("IPA");
        assertThat(beer.getUpc()).isEqualTo("123");
        assertThat(beer.getDescription()).isEqualTo("Desc");
        assertThat(beer.getQuantityOnHand()).isEqualTo(5);
    }
}
