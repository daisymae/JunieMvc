# Change Requirements
Modify the entity in the project called Customer.

The Customer entity has the following properties:
* name - not null
* email 
* phone number
* address line 1 - not null
* address line 2
* city - not null
* state - not null
* zip code - not null

The Customer entity should extend the BaseEntity and has a OneToMany relationship BeerOrder.

As needed, add a flyway migration script for the new Customer JPA Entity.

As needed, add Java DTOs, Mappers, Spring Data Repositories, service and service implementation to support a Spring MVC RESTful CRUD Controller.
As needed, add Tests for all components. Update the OpenAPI documentation for the new contoller operations.
Verify all tests are passing.