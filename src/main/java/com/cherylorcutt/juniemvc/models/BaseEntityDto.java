package com.cherylorcutt.juniemvc.models;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.time.LocalDateTime;

/**
 * Base DTO with common entity metadata fields.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@SuperBuilder
public abstract class BaseEntityDto {
    // read only
    private Integer id;
    // read only
    private Integer version;

    // read only
    private LocalDateTime createdDate;
    // read only
    private LocalDateTime updateDate;
}
