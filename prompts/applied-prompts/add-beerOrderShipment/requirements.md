# Change Requirements
Create a new entity in the project called BeerOrderShipment.

The BeerOrderShipment entity has the following properties:
* shipmentDate
* carrier
* tracking number

The BeerOrder entity has a OneToMany relationship with BeerOrderShipment.

As needed, add Java DTOs, Mappers, Spring Data Repositories, service and service implementation to support a Spring MVC RESTful CRUD Controller.
Add Tests for all components.
Update the OpenAPI documentation for the new controller operations.
Verify all tests are passing.