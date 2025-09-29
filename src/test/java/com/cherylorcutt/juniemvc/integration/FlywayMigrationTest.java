package com.cherylorcutt.juniemvc.integration;

import lombok.extern.log4j.Log4j2;
import org.flywaydb.core.Flyway;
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
import java.sql.SQLException;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

@Log4j2
@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
@ImportAutoConfiguration(FlywayAutoConfiguration.class)
@ActiveProfiles("test")
class FlywayMigrationTest {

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
    void testTableStructure() throws SQLException {
        JdbcTemplate jdbcTemplate = new JdbcTemplate(dataSource);
        log.info("Checking database connection..." + dataSource.getConnection().getMetaData().getURL());
        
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