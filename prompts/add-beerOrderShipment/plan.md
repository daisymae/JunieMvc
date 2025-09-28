# Plan: Add BeerOrderShipment Feature

Goal: Implement BeerOrderShipment entity and full CRUD REST API with proper persistence, mapping, validation, tests, and OpenAPI docs. Ensure minimal, focused changes that integrate cleanly with existing Beer, BeerOrder, and Customer domains while following the provided Spring Boot guidelines.

## 1. Domain and Persistence
1. Define new JPA entity: BeerOrderShipment extends BaseEntity with fields:
   - shipmentDate (LocalDate or Instant; prefer LocalDate if date-only)
   - carrier (String, not null)
   - trackingNumber (String, not null, unique)
   - Many-to-one association to BeerOrder (not null, FetchType.LAZY)
2. Update BeerOrder entity:
   - Add OneToMany Set<BeerOrderShipment> shipments mappedBy "beerOrder", LAZY, no cascade by default.
   - Provide helper addShipment/removeShipment methods to maintain the bidirectional association.
3. Flyway migration:
   - Create V2__add_beer_order_shipment.sql adding table beer_order_shipment with columns:
     - id, version, created_date, update_date (align with existing naming strategy)
     - shipment_date DATE (or TIMESTAMP if using Instant)
     - carrier VARCHAR(100) NOT NULL
     - tracking_number VARCHAR(100) NOT NULL UNIQUE
     - beer_order_id INTEGER NOT NULL FK references beer_order(id) ON DELETE CASCADE
   - Optional index on (beer_order_id) and unique index on (tracking_number).
   - Ensure physical naming matches current conventions (snake_case like created_date, update_date, beer_order_id, tracking_number). 

## 2. API Model (DTOs) and Validation
1. Create BeerOrderShipmentDto extends BaseEntityDto with fields:
   - beerOrderId (Integer) — required for create; returned in responses
   - shipmentDate (String ISO-8601 date or OffsetDateTime if using timestamp) — @NotNull
   - carrier (String) — @NotBlank, size constraints (e.g., max 100)
   - trackingNumber (String) — @NotBlank, size constraints (e.g., max 100)
2. Consider command objects for creation/update:
   - CreateBeerOrderShipmentCommand { beerOrderId, shipmentDate, carrier, trackingNumber }
   - UpdateBeerOrderShipmentCommand { id, shipmentDate, carrier, trackingNumber }
   Using command objects keeps service inputs explicit and decoupled from entity/DTO.

## 3. Mapping (MapStruct)
1. Create BeerOrderShipmentMapper (componentModel = "spring") methods:
   - shipmentToDto(BeerOrderShipment) -> BeerOrderShipmentDto (map beerOrder.id to beerOrderId)
   - createCommandToEntity(CreateBeerOrderShipmentCommand) -> BeerOrderShipment (ignore id/version/createdDate/updateDate; set beerOrder via service lookup)
   - updateEntityFromCommand(UpdateBeerOrderShipmentCommand, @MappingTarget BeerOrderShipment) (updates mutable fields only)
2. Ensure null-safety and ignore associations not directly mapped from DTO when necessary.

## 4. Repository
1. Create BeerOrderShipmentRepository extends JpaRepository<BeerOrderShipment, Integer> with queries:
   - List<BeerOrderShipment> findAllByBeerOrderId(Integer beerOrderId)
   - Optional<BeerOrderShipment> findByTrackingNumber(String trackingNumber)
2. Consider a fetch join query if controller intends to list shipments by order frequently.

## 5. Service Layer
1. Define BeerOrderShipmentService interface with methods:
   - BeerOrderShipmentDto create(CreateBeerOrderShipmentCommand cmd)
   - Optional<BeerOrderShipmentDto> findById(Integer id)
   - List<BeerOrderShipmentDto> listByOrder(Integer beerOrderId)
   - BeerOrderShipmentDto update(UpdateBeerOrderShipmentCommand cmd)
   - boolean deleteById(Integer id)
2. Implement BeerOrderShipmentServiceImpl with constructor injection of repositories and mapper:
   - Validate beer order existence via BeerOrderRepository; throw OrderNotFoundException if not found.
   - Enforce unique trackingNumber; throw DuplicateResourceException on conflict if applicable.
   - Annotate write methods with @Transactional; read methods with @Transactional(readOnly = true).
   - Log at debug level; avoid logging sensitive details.

## 6. Web Layer (Controller)
1. Implement package-private BeerOrderShipmentController under /api/v1:
   - Nested resource path preferred to reflect ownership: /orders/{orderId}/shipments for collection ops.
   - Item resource path: /shipments/{id} for single shipment CRUD (or /orders/{orderId}/shipments/{id}). To keep routes concise and consistent with existing patterns, provide both:
     - POST /orders/{orderId}/shipments — create (201)
     - GET /orders/{orderId}/shipments — list by order (200)
     - GET /shipments/{id} — get by id (200/404)
     - PUT /shipments/{id} — update (200/404)
     - DELETE /shipments/{id} — delete (204/404)
2. Use @Valid on request bodies, return ResponseEntity with explicit statuses.
3. Follow constructor injection; keep controller package-private per guidelines.

## 7. Exception Handling & I18n
1. Add/extend exceptions:
   - ShipmentNotFoundException (404)
   - DuplicateResourceException for tracking number conflicts (409)
2. Update GlobalExceptionHandler to map above to ProblemDetail with consistent titles and properties.
3. Add messages to messages.properties for user-facing errors and validation keys.

## 8. OpenAPI Documentation
1. Components:
   - Add components/schemas/BeerOrderShipment.yaml (fields with descriptions, formats, examples).
   - Add Problem response reuse if not already present.
2. Paths:
   - paths/orders_{orderId}_shipments.yaml (GET list, POST create)
   - paths/shipments_{id}.yaml (GET by id, PUT, DELETE)
   - Tag: Beer Order Shipment
   - Wire into openapi/openapi/openapi.yaml under paths and tags.
3. Run openapi npm test (redocly lint) and fix any style/validation issues.

## 9. Testing Strategy
1. Repository tests (@DataJpaTest):
   - Save and query BeerOrderShipment; findAllByBeerOrderId; unique trackingNumber behavior.
2. Service tests (Mockito):
   - create/list/find/update/delete flows; not-found and duplicate cases; verify transactional boundaries where applicable.
3. Controller tests (WebMvcTest):
   - Validate request/response payloads, status codes, validation errors, and ProblemDetails for exceptions.
4. Integration tests (@SpringBootTest RANDOM_PORT):
   - Happy-path creation and retrieval via HTTP; ensure Flyway migration creates beer_order_shipment and FKs; verify persistence with BeerOrder relationship.
5. Migration tests: extend existing Flyway tests to assert existence and structure of BEER_ORDER_SHIPMENT (columns count and FK columns).
6. Ensure the entire test suite remains green (Beer, Customer, BeerOrder unaffected), updating data setup to satisfy new constraints if needed.

## 10. Configuration & Quality
1. Confirm spring.jpa.open-in-view=false remains.
2. Use constructor injection everywhere; keep controllers package-private.
3. Logging via SLF4J; avoid System.out.
4. Keep migrations immutable; use next Flyway version after V1__init_schema.sql (likely V2__add_beer_order_shipment.sql).
5. Update CHANGES.md summarizing the new feature.

## 11. Delivery & Verification
1. Run: mvn -q -DskipITs=false test — all tests should pass.
2. Run OpenAPI lint: cd .\\openapi && npm ci && npm test.
3. Final code review for adherence to guidelines and minimal-change principle.
