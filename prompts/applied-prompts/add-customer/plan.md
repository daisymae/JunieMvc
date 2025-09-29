Add-Customer Improvement Plan

1. Objectives and Scope
- Implement a robust Customer domain aligned with existing architecture (BaseEntity/BaseEntityDto, MapStruct, services, controllers).
- Provide full CRUD REST API for customers under /api/v1/customers.
- Ensure DB schema is versioned with Flyway.
- Maintain separation of concerns (DTOs vs Entities) and follow Spring guidelines for transactions, validation, and exception handling.
- Extend OpenAPI documentation to include Customer resources and operations.
- Deliver comprehensive automated tests (repository, service, controller) and keep all existing tests passing.

2. Current State Assessment (Baseline)
- Customer-related classes exist in the codebase (entities, DTO, mapper, repository, service, controller, and tests). Review and reconcile with the new requirements:
  - Verify Customer entity extends BaseEntity and models the required fields and one-to-many relation to BeerOrder.
  - Verify DTO extends BaseEntityDto and contains all relevant, validated fields.
  - Verify MapStruct mappings are correct and ignore server-managed fields as needed.
  - Verify CRUD service methods are transactional with clear boundaries.
  - Verify controller path and method signatures, and response semantics (ResponseEntity, proper status codes).
  - Verify Flyway migrations have created/updated the customer table and relationships.
  - Verify OpenAPI contains Customer schemas and paths.

3. Domain Model and Persistence
3.1. Customer Entity
- Extend BaseEntity (id, version, createdDate, updateDate are inherited).
- Fields and constraints (via JPA column constraints; Bean Validation at DTO layer):
  - name: String, not null.
  - email: String, nullable (consider unique index if business requires; not mandated here).
  - phoneNumber: String, nullable.
  - addressLine1: String, not null.
  - addressLine2: String, nullable.
  - city: String, not null.
  - state: String, not null.
  - zipCode: String, not null.
- Relationships:
  - OneToMany Set<BeerOrder> beerOrders mappedBy="customer", lazy, cascade NONE (orders manage their lifecycle) unless requirements dictate otherwise.
- Lombok: @Getter/@Setter/@NoArgsConstructor/@AllArgsConstructor/@SuperBuilder, @ToString(exclude="beerOrders"). Avoid @EqualsAndHashCode to prevent issues with proxies; rely on BaseEntity id semantics if needed.

3.2. BeerOrder Entity
- Already references Customer with @ManyToOne(fetch=LAZY). Verify mappedBy consistency from Customer side.
- No changes to state machine required for this story.

3.3. Flyway Migration(s)
- Add migration script(s) under src/main/resources/db/migration:
  - Vx__create_customer_table.sql (x = next integer):
    - Create table customer with columns matching fields and BaseEntity columns (id, version, created_date, update_date) and not-null constraints for name, address_line_1, city, state, zip_code.
    - Create indexes as appropriate (e.g., idx_customer_email if desired).
  - If schema already exists but differs, add subsequent migrations (e.g., Vx__alter_customer_add_columns.sql) instead of modifying past scripts.
  - Ensure beer_order table has customer_id FK referencing customer(id) with ON DELETE RESTRICT or SET NULL per business choice (prefer RESTRICT here since order requires a customer).

4. API Layer and DTOs
4.1. DTOs
- CustomerDto extends BaseEntityDto with fields:
  - name (NotBlank), email (optional; add @Email if appropriate), phoneNumber (optional), addressLine1 (NotBlank), addressLine2 (optional), city (NotBlank), state (NotBlank), zipCode (NotBlank).
- Use Jakarta Validation annotations to enforce input.

4.2. Mapper
- CustomerMapper (MapStruct):
  - customerToCustomerDto(Customer) -> CustomerDto.
  - customerDtoToCustomer(CustomerDto) -> Customer with mappings:
    - ignore id, createdDate, updateDate, version (managed by JPA), unless performing updates via service logic.
- If updates require merging, service should fetch entity and copy over updatable fields to avoid overriding server-managed fields.

4.3. Repository
- CustomerRepository extends JpaRepository<Customer, Integer> with standard CRUD.

4.4. Service
- CustomerService interface: saveCustomer, getCustomerById, getAllCustomers, deleteCustomerById (return boolean), updateCustomer.
- CustomerServiceImpl:
  - Constructor injection for repository and mapper.
  - @Transactional on write operations, @Transactional(readOnly = true) on reads.
  - Implement update: fetch by id, throw CustomerNotFoundException if not found, map fields from DTO, save, return DTO.

4.5. Controller
- Path: /api/v1/customers
- Visibility: package-private class, constructor injection.
- Endpoints:
  - POST /customers -> 201 Created, returns body CustomerDto.
  - GET /customers/{id} -> 200 OK with CustomerDto or 404.
  - GET /customers -> 200 OK list of CustomerDto.
  - PUT /customers/{id} -> 200 OK updated CustomerDto or 404.
  - DELETE /customers/{id} -> 204 No Content or 404.
- Accept/produce application/json. Use ResponseEntity with explicit status codes.
- Apply @Valid on request DTOs.

4.6. Exception Handling
- Reuse/extend existing GlobalException handling (if present) to map not found and validation errors to RFC 9457 Problem responses.
- Introduce CustomerNotFoundException if not already present with clear messages.

5. OpenAPI Documentation
- Components:
  - components/schemas/Customer.yaml including descriptions, constraints (minLength for NotBlank), and examples.
- Paths:
  - paths/customers.yaml (GET list, POST create).
  - paths/customers_{id}.yaml (GET by id, PUT update, DELETE).
- Tag: "Customer" with description; group under General tag group as others.
- Ensure lint passes via openapi/package.json npm test (redocly lint). Add Problem responses like other resources.

6. Validation, Transactions, and Persistence Guidelines
- Constructor injection across services and controllers.
- Package-private visibility for controllers where feasible.
- @Transactional demarcation per method as described.
- Disable OSIV if not already: spring.jpa.open-in-view=false. Ensure fetch strategies and DTO mapping prevent LazyInitializationException.

7. Logging and Observability
- Use SLF4J in service methods, avoid logging sensitive data.
- Ensure actuator endpoints are appropriately exposed/configured as per project practices.

8. Internationalization
- Externalize user-facing messages (e.g., error messages) into messages.properties for future localization.

9. Testing Strategy
- Repository tests (DataJpaTest) covering save, findById, findAll, update, delete.
- Service tests (Mockito) covering create, read, update, delete, and not-found scenarios.
- Controller tests (WebMvcTest) covering all endpoints, status codes, and validation errors.
- Ensure testcontainers not strictly required here (uses H2 by default). If integration tests are added, use RANDOM_PORT.
- Keep all existing tests (Beer, BeerOrder, etc.) passing.

10. Database Migration Verification
- Run application locally to allow Flyway to apply migrations.
- Verify schema matches entity mapping; adjust with additional migrations if necessary.

11. Delivery Checklist
- Code compiles and all unit/integration tests pass.
- Redocly lint passes for updated OpenAPI.
- CHANGES.md updated with Customer feature details.
- No breaking changes in existing APIs.

12. Phased Execution Plan
- Phase 1: Review current Customer implementation and gap analysis.
- Phase 2: Update entity and relations; add Flyway migration.
- Phase 3: Update DTO/Mapper/Repository/Service/Controller as needed.
- Phase 4: Extend OpenAPI specs and run redocly lint.
- Phase 5: Write/adjust tests and ensure green build.
- Phase 6: Documentation updates and final verification.
