package com.cherylorcutt.juniemvc.services;

import com.cherylorcutt.juniemvc.models.BeerDto;
import com.cherylorcutt.juniemvc.models.BeerPatchDto;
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
     * Paged list of beers with optional filters.
     * If filters are null/blank, returns all beers; otherwise applies the provided filters as a conjunction.
     *
     * @param beerName optional name filter (contains, case-insensitive)
     * @param beerStyle optional style filter (contains, case-insensitive)
     * @param pageable Spring Data pageable (page, size, sort)
     * @return a page of BeerDto
     */
    Page<BeerDto> listBeers(String beerName, String beerStyle, Pageable pageable);

    /**
     * Apply a partial update to an existing beer using non-null values from the patch DTO.
     *
     * @param id beer id to patch
     * @param patchDto partial fields to update (nulls ignored)
     * @return the updated BeerDto
     */
    BeerDto patchBeer(Integer id, BeerPatchDto patchDto);

    /**
     * Delete a beer by its ID
     * 
     * @param id the beer ID
     * @return true if the beer was deleted, false if it was not found
     */
    boolean deleteBeerById(Integer id);
}