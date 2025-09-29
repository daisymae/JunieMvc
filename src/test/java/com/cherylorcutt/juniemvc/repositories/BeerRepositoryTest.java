package com.cherylorcutt.juniemvc.repositories;

import com.cherylorcutt.juniemvc.entities.Beer;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class BeerRepositoryTest {

    @Autowired
    BeerRepository beerRepository;

    @Test
    void testSaveBeer() {
        // Given
        Beer beer = Beer.builder()
                .beerName("Test Beer")
                .beerStyle("IPA")
                .upc("123456")
                .price(new BigDecimal("12.99"))
                .quantityOnHand(100)
                .build();

        // When
        Beer savedBeer = beerRepository.save(beer);

        // Then
        assertThat(savedBeer).isNotNull();
        assertThat(savedBeer.getId()).isNotNull();
        assertThat(savedBeer.getBeerName()).isEqualTo("Test Beer");
    }

    @Test
    void testFindBeerById() {
        // Given
        Beer beer = Beer.builder()
                .beerName("Test Beer")
                .beerStyle("IPA")
                .upc("123456")
                .price(new BigDecimal("12.99"))
                .quantityOnHand(100)
                .build();
        Beer savedBeer = beerRepository.save(beer);

        // When
        Optional<Beer> foundBeer = beerRepository.findById(savedBeer.getId());

        // Then
        assertThat(foundBeer).isPresent();
        assertThat(foundBeer.get().getBeerName()).isEqualTo("Test Beer");
    }

    @Test
    void testFindAllBeers() {
        // Given
        Beer beer1 = Beer.builder()
                .beerName("Test Beer 1")
                .beerStyle("IPA")
                .upc("123456")
                .price(new BigDecimal("12.99"))
                .quantityOnHand(100)
                .build();

        Beer beer2 = Beer.builder()
                .beerName("Test Beer 2")
                .beerStyle("Stout")
                .upc("654321")
                .price(new BigDecimal("14.99"))
                .quantityOnHand(200)
                .build();

        beerRepository.save(beer1);
        beerRepository.save(beer2);

        // When
        List<Beer> beers = beerRepository.findAll();

        // Then
        assertThat(beers).isNotNull();
        assertThat(beers.size()).isGreaterThanOrEqualTo(2);
    }

    @Test
    void testUpdateBeer() {
        // Given
        Beer beer = Beer.builder()
                .beerName("Test Beer")
                .beerStyle("IPA")
                .upc("123456")
                .price(new BigDecimal("12.99"))
                .quantityOnHand(100)
                .build();
        Beer savedBeer = beerRepository.save(beer);

        // When
        savedBeer.setBeerName("Updated Beer Name");
        Beer updatedBeer = beerRepository.save(savedBeer);

        // Then
        assertThat(updatedBeer.getBeerName()).isEqualTo("Updated Beer Name");
    }

    @Test
    void testDeleteBeer() {
        // Given
        Beer beer = Beer.builder()
                .beerName("Test Beer")
                .beerStyle("IPA")
                .upc("123456")
                .price(new BigDecimal("12.99"))
                .quantityOnHand(100)
                .build();
        Beer savedBeer = beerRepository.save(beer);

        // When
        beerRepository.delete(savedBeer);
        Optional<Beer> foundBeer = beerRepository.findById(savedBeer.getId());

        // Then
        assertThat(foundBeer).isEmpty();
    }

    @Test
    void testFindAllByBeerNameContainingIgnoreCase_WithPageable() {
        // Given
        Beer beer1 = Beer.builder()
                .beerName("Test Beer")
                .beerStyle("IPA")
                .upc("111111")
                .price(new java.math.BigDecimal("9.99"))
                .quantityOnHand(10)
                .build();
        Beer beer2 = Beer.builder()
                .beerName("Another Beer")
                .beerStyle("Stout")
                .upc("222222")
                .price(new java.math.BigDecimal("8.99"))
                .quantityOnHand(20)
                .build();
        Beer beer3 = Beer.builder()
                .beerName("Soda Pop")
                .beerStyle("NA")
                .upc("333333")
                .price(new java.math.BigDecimal("1.99"))
                .quantityOnHand(30)
                .build();

        beerRepository.save(beer1);
        beerRepository.save(beer2);
        beerRepository.save(beer3);

        // When
        org.springframework.data.domain.Pageable pageable = org.springframework.data.domain.PageRequest.of(0, 10);
        org.springframework.data.domain.Page<Beer> page = beerRepository.findAllByBeerNameContainingIgnoreCase("beer", pageable);

        // Then
        assertThat(page).isNotNull();
        assertThat(page.getTotalElements()).isGreaterThanOrEqualTo(2);
        assertThat(page.getContent()).allMatch(b -> b.getBeerName().toLowerCase().contains("beer"));
    }
    
    @Test
    void testFindAllByBeerStyleContainingIgnoreCase_WithPageable() {
        // Given
        Beer beer1 = Beer.builder()
                .beerName("Hoppy IPA")
                .beerStyle("IPA")
                .upc("111111")
                .price(new java.math.BigDecimal("9.99"))
                .quantityOnHand(10)
                .build();
        Beer beer2 = Beer.builder()
                .beerName("Double Trouble")
                .beerStyle("Double IPA")
                .upc("222222")
                .price(new java.math.BigDecimal("11.99"))
                .quantityOnHand(15)
                .build();
        Beer beer3 = Beer.builder()
                .beerName("Dark Stout")
                .beerStyle("Stout")
                .upc("333333")
                .price(new java.math.BigDecimal("12.99"))
                .quantityOnHand(20)
                .build();
        beerRepository.save(beer1);
        beerRepository.save(beer2);
        beerRepository.save(beer3);

        // When
        org.springframework.data.domain.Pageable pageable = org.springframework.data.domain.PageRequest.of(0, 10);
        org.springframework.data.domain.Page<Beer> page = beerRepository.findAllByBeerStyleContainingIgnoreCase("ipa", pageable);

        // Then
        assertThat(page).isNotNull();
        assertThat(page.getTotalElements()).isGreaterThanOrEqualTo(2);
        assertThat(page.getContent()).allMatch(b -> b.getBeerStyle().toLowerCase().contains("ipa"));
    }

    @Test
    void testFindAllByBeerNameAndBeerStyleContainingIgnoreCase_WithPageable() {
        // Given
        Beer beer1 = Beer.builder()
                .beerName("Crisp Beer")
                .beerStyle("IPA")
                .upc("444444")
                .price(new java.math.BigDecimal("7.99"))
                .quantityOnHand(12)
                .build();
        Beer beer2 = Beer.builder()
                .beerName("Crisp Beer 2")
                .beerStyle("Lager")
                .upc("555555")
                .price(new java.math.BigDecimal("6.99"))
                .quantityOnHand(18)
                .build();
        beerRepository.save(beer1);
        beerRepository.save(beer2);

        // When
        org.springframework.data.domain.Pageable pageable = org.springframework.data.domain.PageRequest.of(0, 10);
        org.springframework.data.domain.Page<Beer> page = beerRepository.findAllByBeerNameContainingIgnoreCaseAndBeerStyleContainingIgnoreCase("Crisp", "IPA", pageable);

        // Then
        assertThat(page).isNotNull();
        assertThat(page.getTotalElements()).isEqualTo(1);
        assertThat(page.getContent().get(0).getBeerName()).contains("Crisp");
        assertThat(page.getContent().get(0).getBeerStyle()).contains("IPA");
    }
}