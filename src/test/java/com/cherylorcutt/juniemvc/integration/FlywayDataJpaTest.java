package com.cherylorcutt.juniemvc.integration;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.ImportAutoConfiguration;
import org.springframework.boot.autoconfigure.flyway.FlywayAutoConfiguration;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;

import javax.sql.DataSource;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@ImportAutoConfiguration(FlywayAutoConfiguration.class)
@ActiveProfiles("test")
public class FlywayDataJpaTest {

    @Autowired
    private DataSource dataSource;

    @Disabled
    @Test
    void testTablesExist() {
        JdbcTemplate jdbcTemplate = new JdbcTemplate(dataSource);
        
        // Check if all tables exist
        List<String> tables = jdbcTemplate.queryForList(
                "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = 'PUBLIC'",
                String.class
        );
        
        assertTrue(tables.contains("CUSTOMER"), "Customer table does not exist");
        assertTrue(tables.contains("BEER"), "Beer table does not exist");
        assertTrue(tables.contains("BEER_ORDER"), "BeerOrder table does not exist");
        assertTrue(tables.contains("BEER_ORDER_LINE"), "BeerOrderLine table does not exist");
        assertTrue(tables.contains("FLYWAY_SCHEMA_HISTORY"), "Flyway schema history table does not exist");
    }
    
    @Test
    void testTableStructure() {
        JdbcTemplate jdbcTemplate = new JdbcTemplate(dataSource);
        
        // Check Customer table structure
        List<Map<String, Object>> customerColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'CUSTOMER'"
        );
        assertEquals(12, customerColumns.size(), "Customer table should have 12 columns");
        
        // Check Beer table structure
        List<Map<String, Object>> beerColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER'"
        );
        assertEquals(10, beerColumns.size(), "Beer table should have 10 columns");
        
        // Check BeerOrder table structure
        List<Map<String, Object>> beerOrderColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER_ORDER'"
        );
        assertEquals(7, beerOrderColumns.size(), "BeerOrder table should have 7 columns");
        
        // Check BeerOrderLine table structure
        List<Map<String, Object>> beerOrderLineColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER_ORDER_LINE'"
        );
        assertEquals(7, beerOrderLineColumns.size(), "BeerOrderLine table should have 7 columns");

        // Check BeerOrderShipment table structure
        List<Map<String, Object>> beerOrderShipmentColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER_ORDER_SHIPMENT'"
        );
        assertEquals(8, beerOrderShipmentColumns.size(), "BeerOrderShipment table should have 8 columns");
    }
}