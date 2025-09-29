package com.cherylorcutt.juniemvc.repositories;

import com.cherylorcutt.juniemvc.entities.Beer;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BeerRepository extends JpaRepository<Beer, Integer> {
    // JpaRepository provides basic CRUD operations
    // The generic types are: <Entity type, ID type>

    Page<Beer> findAllByBeerNameContainingIgnoreCase(String beerName, Pageable pageable);

    Page<Beer> findAllByBeerStyleContainingIgnoreCase(String beerStyle, Pageable pageable);

    Page<Beer> findAllByBeerNameContainingIgnoreCaseAndBeerStyleContainingIgnoreCase(String beerName, String beerStyle, Pageable pageable);
}