# Add-BeerOrderShipment Tasks Checklist

Note: Use [ ] to mark pending tasks and [x] to mark completed tasks. Follow the order where practical; some items can proceed in parallel.

1. [x] Phase 1 — Domain and Persistence
   - [x] Create BeerOrderShipment entity extending BaseEntity with fields:
     - [x] shipmentDate (LocalDate preferred for date-only)
     - [x] carrier (String, not null)
     - [x] trackingNumber (String, not null, unique)
     - [x] beerOrder (ManyToOne BeerOrder, LAZY, not null)
   - [x] Update BeerOrder entity:
     - [x] Add OneToMany Set<BeerOrderShipment> shipments mappedBy "beerOrder", fetch = LAZY
     - [x] Add helper methods addShipment/removeShipment to maintain bidirectional association
   - [x] Flyway migration:
     - [x] Determine next version (after V1__init_schema.sql)
     - [x] Create src/main/resources/db/migration/V2__add_beer_order_shipment.sql
     - [x] Define table beer_order_shipment with columns:
       - [x] id, version, created_date, update_date
       - [x] shipment_date DATE (or TIMESTAMP if using Instant)
       - [x] carrier VARCHAR(100) NOT NULL
       - [x] tracking_number VARCHAR(100) NOT NULL UNIQUE
       - [x] beer_order_id INTEGER NOT NULL FK REFERENCES beer_order(id) ON DELETE CASCADE
     - [x] Add index on beer_order_id and unique index on tracking_number

2. [x] Phase 2 — API Model (DTOs) and Validation
   - [x] Create BeerOrderShipmentDto extends BaseEntityDto with fields:
     - [x] beerOrderId (Integer) — required
     - [x] shipmentDate (ISO-8601 date string) — @NotNull
     - [x] carrier — @NotBlank, size <= 100
     - [x] trackingNumber — @NotBlank, size <= 100
   - [x] Define command objects:
     - [x] CreateBeerOrderShipmentCommand { beerOrderId, shipmentDate, carrier, trackingNumber }
     - [x] UpdateBeerOrderShipmentCommand { id, shipmentDate, carrier, trackingNumber }

3. [x] Phase 3 — Mapping (MapStruct)
   - [x] Create BeerOrderShipmentMapper (componentModel = "spring"):
     - [x] shipmentToDto(BeerOrderShipment) -> BeerOrderShipmentDto (map beerOrder.id -> beerOrderId)
     - [x] createCommandToEntity(CreateBeerOrderShipmentCommand) -> BeerOrderShipment (ignore id/version/createdDate/updateDate)
     - [x] updateEntityFromCommand(UpdateBeerOrderShipmentCommand, @MappingTarget BeerOrderShipment)

4. [x] Phase 4 — Repository
   - [x] Create BeerOrderShipmentRepository extends JpaRepository<BeerOrderShipment, Integer>
   - [x] Add queries:
     - [x] List<BeerOrderShipment> findAllByBeerOrderId(Integer beerOrderId)
     - [x] Optional<BeerOrderShipment> findByTrackingNumber(String trackingNumber)

5. [x] Phase 5 — Service Layer
   - [x] Define BeerOrderShipmentService interface with methods:
     - [x] BeerOrderShipmentDto create(CreateBeerOrderShipmentCommand cmd)
     - [x] Optional<BeerOrderShipmentDto> findById(Integer id)
     - [x] List<BeerOrderShipmentDto> listByOrder(Integer beerOrderId)
     - [x] BeerOrderShipmentDto update(UpdateBeerOrderShipmentCommand cmd)
     - [x] boolean deleteById(Integer id)
   - [x] Implement BeerOrderShipmentServiceImpl (constructor injection):
     - [x] Inject BeerOrderShipmentRepository, BeerOrderRepository, BeerOrderShipmentMapper
     - [x] Validate BeerOrder existence; throw OrderNotFoundException if missing
     - [x] Enforce unique trackingNumber; throw DuplicateResourceException on conflict
     - [x] Annotate writes with @Transactional and reads with @Transactional(readOnly = true)
     - [x] Add debug-level logging without sensitive data

6. [x] Phase 6 — Web Layer (Controller)
   - [x] Implement package-private BeerOrderShipmentController under /api/v1
   - [x] Endpoints:
     - [x] POST /orders/{orderId}/shipments — create (201)
     - [x] GET /orders/{orderId}/shipments — list by order (200)
     - [x] GET /shipments/{id} — get by id (200/404)
     - [x] PUT /shipments/{id} — update (200/404)
     - [x] DELETE /shipments/{id} — delete (204/404)
   - [x] Use @Valid on request bodies and ResponseEntity for explicit statuses
   - [x] Ensure constructor injection and package-private visibility

7. [x] Phase 7 — Exception Handling & Internationalization
   - [x] Add ShipmentNotFoundException (404)
   - [x] Add DuplicateResourceException for tracking number conflicts (409)
   - [x] Update GlobalExceptionHandler to map new exceptions to ProblemDetail
   - [x] Update messages.properties with new error messages and validation keys

8. [x] Phase 8 — OpenAPI Documentation
   - [x] Add components/schemas/BeerOrderShipment.yaml with fields, formats, descriptions, examples
   - [x] Add paths:
     - [x] openapi/openapi/paths/orders_{orderId}_shipments.yaml (GET, POST)
     - [x] openapi/openapi/paths/shipments_{id}.yaml (GET, PUT, DELETE)
   - [x] Add "Beer Order Shipment" tag and wire new paths into openapi/openapi/openapi.yaml
   - [ ] Run OpenAPI lint: cd .\openapi && npm ci && npm test; fix any issues

9. [ ] Phase 9 — Testing Strategy
   - [x] Repository tests (@DataJpaTest): save, findAllByBeerOrderId, findByTrackingNumber
   - [ ] Service tests (Mockito): create, listByOrder, findById, update, delete; not-found and duplicate cases
   - [x] Controller tests (WebMvcTest): payload validation, status codes, ProblemDetails
   - [ ] Integration tests (@SpringBootTest RANDOM_PORT): create and retrieve via HTTP; verify persistence and FK; ensure migration works
   - [x] Migration tests: extend Flyway tests to verify BEER_ORDER_SHIPMENT table, columns, and FK
   - [ ] Ensure existing suite (Beer, Customer, BeerOrder) still passes; update test setups if needed

10. [ ] Phase 10 — Configuration & Quality
    - [x] Confirm spring.jpa.open-in-view=false remains
    - [x] Ensure constructor injection across components; controllers package-private
    - [x] Ensure proper logging (SLF4J); avoid System.out
    - [x] Keep migrations immutable; correct versioning (V2__add_beer_order_shipment.sql)
    - [ ] Update CHANGES.md with feature summary

11. [ ] Phase 11 — Delivery & Verification
    - [ ] Run full build and tests: mvn -q -DskipITs=false test
    - [ ] Run OpenAPI lint: cd .\openapi && npm ci && npm test
    - [ ] Final review for adherence to guidelines and minimal-change principle
