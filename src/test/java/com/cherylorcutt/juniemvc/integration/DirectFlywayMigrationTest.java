package com.cherylorcutt.juniemvc.integration;

import org.flywaydb.core.Flyway;
import org.h2.jdbcx.JdbcDataSource;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;

import javax.sql.DataSource;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

/**
 * This test directly uses Flyway without relying on Spring Boot's test context.
 * It creates an in-memory H2 database, applies the Flyway migrations, and verifies
 * that the tables are created correctly.
 */
public class DirectFlywayMigrationTest {

    private DataSource dataSource;
    private Flyway flyway;
    private JdbcTemplate jdbcTemplate;

    @BeforeEach
    void setUp() {
        // Create an in-memory H2 database
        JdbcDataSource h2DataSource = new JdbcDataSource();
        h2DataSource.setURL("jdbc:h2:mem:testdb;DB_CLOSE_DELAY=-1");
        h2DataSource.setUser("sa");
        h2DataSource.setPassword("");
        this.dataSource = h2DataSource;
        
        // Create JdbcTemplate
        this.jdbcTemplate = new JdbcTemplate(dataSource);
        
        // Configure Flyway
        this.flyway = Flyway.configure()
                .dataSource(dataSource)
                .locations("classpath:db/migration")
                .load();
    }

    @Disabled
    @Test
    void testFlywayMigration() {
        // Apply migrations
        var migrateResult = flyway.migrate();
        
        // Verify that at least one migration was applied
        assertTrue(migrateResult.migrationsExecuted > 0, "No migrations were applied");
        
        // Verify that the schema history table exists
        List<String> tables = jdbcTemplate.queryForList(
                "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = 'PUBLIC'",
                String.class
        );
        
        // Convert all table names to uppercase for case-insensitive comparison
        List<String> upperCaseTables = tables.stream()
                .map(String::toUpperCase)
                .toList();
        
        assertTrue(upperCaseTables.contains("FLYWAY_SCHEMA_HISTORY"), "Flyway schema history table does not exist");
    }
    
    @Test
    void testTablesExist() {
        // Apply migrations
        flyway.migrate();
        
        // Check if all tables exist
        List<String> tables = jdbcTemplate.queryForList(
                "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_SCHEMA = 'PUBLIC'",
                String.class
        );
        
        assertTrue(tables.contains("CUSTOMER"), "Customer table does not exist");
        assertTrue(tables.contains("BEER"), "Beer table does not exist");
        assertTrue(tables.contains("BEER_ORDER"), "BeerOrder table does not exist");
        assertTrue(tables.contains("BEER_ORDER_LINE"), "BeerOrderLine table does not exist");
        assertTrue(tables.contains("BEER_ORDER_SHIPMENT"), "BeerOrderShipment table does not exist");
    }
    
    @Test
    void testTableStructure() {
        // Apply migrations
        flyway.migrate();
        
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
    
    @Test
    void testForeignKeyColumns() {
        // Apply migrations
        flyway.migrate();
        
        // Verify that the foreign key columns exist in the tables
        
        // Check if CUSTOMER_ID column exists in BEER_ORDER table
        List<Map<String, Object>> beerOrderColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER_ORDER' AND COLUMN_NAME = 'CUSTOMER_ID'"
        );
        assertEquals(1, beerOrderColumns.size(), "CUSTOMER_ID column should exist in BEER_ORDER table");
        
        // Check if BEER_ORDER_ID column exists in BEER_ORDER_LINE table
        List<Map<String, Object>> beerOrderLineColumns1 = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER_ORDER_LINE' AND COLUMN_NAME = 'BEER_ORDER_ID'"
        );
        assertEquals(1, beerOrderLineColumns1.size(), "BEER_ORDER_ID column should exist in BEER_ORDER_LINE table");
        
        // Check if BEER_ID column exists in BEER_ORDER_LINE table
        List<Map<String, Object>> beerOrderLineColumns2 = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER_ORDER_LINE' AND COLUMN_NAME = 'BEER_ID'"
        );
        assertEquals(1, beerOrderLineColumns2.size(), "BEER_ID column should exist in BEER_ORDER_LINE table");

        // Check if BEER_ORDER_ID column exists in BEER_ORDER_SHIPMENT table
        List<Map<String, Object>> shipmentColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER_ORDER_SHIPMENT' AND COLUMN_NAME = 'BEER_ORDER_ID'"
        );
        assertEquals(1, shipmentColumns.size(), "BEER_ORDER_ID column should exist in BEER_ORDER_SHIPMENT table");
    }
}