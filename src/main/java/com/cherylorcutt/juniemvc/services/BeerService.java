package com.cherylorcutt.juniemvc.services;

import com.cherylorcutt.juniemvc.models.BeerDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;

/**
 * Service interface for Beer operations
 */
public interface BeerService {
    
    /**
     * Save a new beer or update an existing one
     * 
     * @param beerDto the beer DTO to save
     * @return the saved beer DTO
     */
    BeerDto saveBeer(BeerDto beerDto);
    
    /**
     * Get a beer by its ID
     * 
     * @param id the beer ID
     * @return an Optional containing the beer DTO if found, or empty if not found
     */
    Optional<BeerDto> getBeerById(Integer id);
    
    /**
     * Get all beers (legacy list API).
     *
     * @return a list of all beer DTOs
     */
    List<BeerDto> getAllBeers();

    /**
     * Paged list of beers with optional name filter.
     * If beerName is null/blank, returns all beers; otherwise filters by name containing (case-insensitive).
     *
     * @param beerName optional name filter
     * @param pageable Spring Data pageable (page, size, sort)
     * @return a page of BeerDto
     */
    Page<BeerDto> listBeers(String beerName, Pageable pageable);

    /**
     * Delete a beer by its ID
     * 
     * @param id the beer ID
     * @return true if the beer was deleted, false if it was not found
     */
    boolean deleteBeerById(Integer id);
}