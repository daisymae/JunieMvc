package com.cherylorcutt.juniemvc.controllers;

import com.cherylorcutt.juniemvc.exceptions.GlobalExceptionHandler;
import com.cherylorcutt.juniemvc.models.BeerOrderShipmentDto;
import com.cherylorcutt.juniemvc.services.BeerOrderShipmentService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.is;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
class BeerOrderShipmentControllerTest {

    private MockMvc mockMvc;
    private ObjectMapper objectMapper;

    @Mock
    private BeerOrderShipmentService shipmentService;

    @InjectMocks
    private BeerOrderShipmentController controller;

    @BeforeEach
    void setup() {
        mockMvc = MockMvcBuilders.standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
        objectMapper = new ObjectMapper();
    }

    @Test
    void createShipment_ShouldReturnCreated() throws Exception {
        // given
        BeerOrderShipmentDto responseDto = BeerOrderShipmentDto.builder()
                .id(1)
                .beerOrderId(99)
                .shipmentDate(LocalDate.parse("2025-09-28"))
                .carrier("UPS")
                .trackingNumber("1Z999")
                .build();
        when(shipmentService.create(any())).thenReturn(responseDto);

        String requestJson = "{\n  \"shipmentDate\": \"2025-09-28\",\n  \"carrier\": \"UPS\",\n  \"trackingNumber\": \"1Z999\"\n}";

        // when/then
        mockMvc.perform(post("/api/v1/orders/99/shipments")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id", is(1)))
                .andExpect(jsonPath("$.beerOrderId", is(99)))
                .andExpect(jsonPath("$.carrier", is("UPS")))
                .andExpect(jsonPath("$.trackingNumber", is("1Z999")));
    }

    @Test
    void listShipments_ShouldReturnList() throws Exception {
        // given
        BeerOrderShipmentDto dto1 = BeerOrderShipmentDto.builder()
                .id(1).beerOrderId(99).shipmentDate(LocalDate.now()).carrier("UPS").trackingNumber("T1").build();
        BeerOrderShipmentDto dto2 = BeerOrderShipmentDto.builder()
                .id(2).beerOrderId(99).shipmentDate(LocalDate.now()).carrier("FedEx").trackingNumber("T2").build();
        when(shipmentService.listByOrder(anyInt())).thenReturn(List.of(dto1, dto2));

        // when/then
        mockMvc.perform(get("/api/v1/orders/99/shipments"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(2)))
                .andExpect(jsonPath("$[0].id", is(1)))
                .andExpect(jsonPath("$[1].id", is(2)));
    }

    @Test
    void getShipmentById_ShouldReturnShipment_WhenFound() throws Exception {
        BeerOrderShipmentDto dto = BeerOrderShipmentDto.builder()
                .id(1).beerOrderId(99).shipmentDate(LocalDate.now()).carrier("UPS").trackingNumber("T1").build();
        when(shipmentService.findById(anyInt())).thenReturn(Optional.of(dto));

        mockMvc.perform(get("/api/v1/shipments/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is(1)));
    }

    @Test
    void getShipmentById_ShouldReturnNotFound_WhenMissing() throws Exception {
        when(shipmentService.findById(anyInt())).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/v1/shipments/1"))
                .andExpect(status().isNotFound());
    }

    @Test
    void updateShipment_ShouldReturnOk() throws Exception {
        BeerOrderShipmentDto dto = BeerOrderShipmentDto.builder()
                .id(1).beerOrderId(99).shipmentDate(LocalDate.parse("2025-09-28")).carrier("UPS").trackingNumber("T1").build();
        when(shipmentService.update(any())).thenReturn(dto);

        String requestJson = "{\n  \"shipmentDate\": \"2025-09-28\",\n  \"carrier\": \"UPS\",\n  \"trackingNumber\": \"T1\"\n}";

        mockMvc.perform(put("/api/v1/shipments/1")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(requestJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id", is(1)));
    }

    @Test
    void deleteShipment_ShouldReturn204_WhenDeleted() throws Exception {
        when(shipmentService.deleteById(anyInt())).thenReturn(true);

        mockMvc.perform(delete("/api/v1/shipments/1"))
                .andExpect(status().isNoContent());
    }

    @Test
    void deleteShipment_ShouldReturn404_WhenNotFound() throws Exception {
        when(shipmentService.deleteById(anyInt())).thenReturn(false);

        mockMvc.perform(delete("/api/v1/shipments/1"))
                .andExpect(status().isNotFound());
    }
}
