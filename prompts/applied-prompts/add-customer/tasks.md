# Add-Customer Tasks Checklist

Note: Use [ ] to mark pending tasks and [x] to mark completed tasks. Follow the order where practical; some items can proceed in parallel.

1. [x] Phase 1 — Baseline Review and Gap Analysis
   - [x] Review current Customer entity, DTOs, mappers, repository, service, controller, and tests.
   - [x] Verify Customer entity extends BaseEntity and includes required fields and OneToMany beerOrders.
   - [x] Verify DTO extends BaseEntityDto and uses proper Jakarta Validation constraints.
   - [x] Verify Flyway has customer table and FK from beer_order to customer; identify required migrations.
   - [x] Verify OpenAPI contains Customer schemas and paths; identify missing documentation.

2. [x] Domain Model — Customer Entity
   - [x] Implement/adjust Customer entity to extend BaseEntity.
   - [x] Add fields: name (not null), email (nullable), phoneNumber (nullable), addressLine1 (not null), addressLine2 (nullable), city (not null), state (not null), zipCode (not null).
   - [x] Add OneToMany relation: Set<BeerOrder> beerOrders mappedBy="customer", fetch=LAZY; avoid cascade unless required.
   - [x] Add Lombok annotations: @Getter, @Setter, @NoArgsConstructor, @AllArgsConstructor, @SuperBuilder, @ToString(exclude="beerOrders").
   - [x] Ensure no problematic @EqualsAndHashCode usage (rely on BaseEntity id semantics).

3. [x] Persistence — Flyway Migrations
   - [x] Determine next Flyway version number.
   - [x] Create migration file: src/main/resources/db/migration/V{next}__update_customer_table.sql.
   - [x] Update customer table with columns: id, version, created_date (immutable), update_date, name (NOT NULL), email, phone_number, address_line_1 (NOT NULL), address_line_2, city (NOT NULL), state (NOT NULL), zip_code (NOT NULL).
   - [x] Add FK in beer_order.customer_id -> customer.id with ON DELETE RESTRICT.
   - [x] Add optional indexes (e.g., email) if desired.
   - [x] Run app/tests to validate migration applies successfully.

4. [x] API Layer — DTOs and Validation
   - [x] Create/adjust CustomerDto extends BaseEntityDto with fields: name, email, phoneNumber, addressLine1, addressLine2, city, state, zipCode.
   - [x] Add validation: @NotBlank on required fields; consider @Email on email.

5. [x] Mapping — MapStruct
   - [x] Implement/adjust CustomerMapper:
     - [x] customerToCustomerDto(Customer) -> CustomerDto.
     - [x] customerDtoToCustomer(CustomerDto) -> Customer (ignore id, version, createdDate, updateDate).

6. [x] Repository
   - [x] Ensure CustomerRepository extends JpaRepository<Customer, Integer>.

7. [x] Service Layer
   - [x] Define CustomerService interface with methods: saveCustomer, getCustomerById, getAllCustomers, updateCustomer, deleteCustomerById.
   - [x] Implement CustomerServiceImpl with constructor injection of repository and mapper.
   - [x] Annotate write methods with @Transactional and read methods with @Transactional(readOnly = true).
   - [x] Implement update flow: fetch by id, throw CustomerNotFoundException if missing, copy updatable fields, save, return DTO.
   - [x] Add logging via SLF4J (avoid sensitive data).

8. [x] Web Layer — Controller
   - [x] Implement package-private CustomerController at /api/v1/customers with constructor injection.
   - [x] Endpoints: POST (201), GET /{id} (200 or 404), GET (200 list), PUT /{id} (200 or 404), DELETE /{id} (204 or 404).
   - [x] Use @Valid on request bodies and ResponseEntity for explicit statuses.

9. [x] Exception Handling
   - [x] Add/ensure CustomerNotFoundException with clear message.
   - [x] Ensure GlobalExceptionHandler maps exceptions to RFC 9457 Problem details consistently.

10. [ ] OpenAPI Documentation
   - [x] Create components/schemas/Customer.yaml with field descriptions, minLength for required strings, and realistic examples.
   - [x] Add paths/customers.yaml (GET list, POST create) and paths/customers_{id}.yaml (GET by id, PUT, DELETE).
   - [x] Add "Customer" tag and wire new paths into openapi/openapi/openapi.yaml.
   - [ ] Run `cd .\openapi && npm ci && npm test` to lint; resolve any lint errors.

11. [x] Configuration & Guidelines
   - [x] Confirm spring.jpa.open-in-view=false in application configuration.
   - [x] Ensure constructor injection and package-private controller visibility per guidelines.

12. [x] Internationalization
   - [x] Externalize user-facing messages (e.g., not found, validation) into messages.properties.

13. [ ] Testing
    - [ ] Repository tests (DataJpaTest) for Customer: save, findById, findAll, update, delete.
    - [ ] Service tests (Mockito) for Customer: create, read, update, delete, not-found scenarios.
    - [ ] Controller tests (WebMvcTest) for Customer endpoints including validation errors and status codes.
    - [ ] Ensure all existing tests (Beer, BeerOrder, etc.) still pass.

14. [ ] Verification & Delivery
    - [ ] Run full build/tests: `mvn -q -DskipITs=false test` (or equivalent).
    - [ ] Verify Flyway schema applied and matches entities.
    - [ ] Redocly lint passes with Customer additions.
    - [ ] Update CHANGES.md with Customer feature summary.
    - [ ] Final review of code quality, logging, and adherence to guidelines.