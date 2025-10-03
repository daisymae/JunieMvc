package com.cherylorcutt.juniemvc.web;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.forwardedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Integration test to verify SPA deep-link fallback:
 * - Non-API paths without a dot are forwarded to /index.html
 * - API paths (/api/**) are handled by REST controllers and are not forwarded
 */
@SpringBootTest
@AutoConfigureMockMvc
class FrontendForwardingControllerIT {

    @Autowired
    MockMvc mockMvc;

    @Test
    void nonApiPathsAreForwardedToIndexHtml() throws Exception {
        mockMvc.perform(get("/beers"))
                .andExpect(status().isOk())
                .andExpect(forwardedUrl("/index.html"));
    }

    @Test
    void apiPathsAreNotForwarded() throws Exception {
        mockMvc.perform(get("/api/v1/beers"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith("application/json"));
    }
}
