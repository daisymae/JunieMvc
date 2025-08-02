package com.cherylorcutt.juniemvc.integration;

import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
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
@ActiveProfiles("test")
public class FlywayMigrationTest {

    @Autowired
    private Flyway flyway;

    @Autowired
    private DataSource dataSource;

    @Test
    void testFlywayMigration() {
        // Verify that Flyway is properly configured
        assertNotNull(flyway);
        
        // Get migration info
        var appliedMigrations = flyway.info().applied();
        
        // Verify that at least one migration was applied
        assertTrue(appliedMigrations.length > 0, "No migrations were applied");
        
        // Verify that our V1 migration was applied
        boolean foundV1Migration = false;
        for (var migration : appliedMigrations) {
            if (migration.getVersion().toString().startsWith("1")) {
                foundV1Migration = true;
                break;
            }
        }
        assertTrue(foundV1Migration, "V1 migration was not applied");
    }
    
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
        assertEquals(7, customerColumns.size(), "Customer table should have 7 columns");
        
        // Check Beer table structure
        List<Map<String, Object>> beerColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER'"
        );
        assertEquals(9, beerColumns.size(), "Beer table should have 9 columns");
        
        // Check BeerOrder table structure
        List<Map<String, Object>> beerOrderColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER_ORDER'"
        );
        assertEquals(8, beerOrderColumns.size(), "BeerOrder table should have 8 columns");
        
        // Check BeerOrderLine table structure
        List<Map<String, Object>> beerOrderLineColumns = jdbcTemplate.queryForList(
                "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_NAME = 'BEER_ORDER_LINE'"
        );
        assertEquals(8, beerOrderLineColumns.size(), "BeerOrderLine table should have 8 columns");
    }
}