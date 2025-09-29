# Placeholders Definitions.
The following key value pairs are used to replace placeholders in the prompt. Format variable defines the variable name, and
value defines the value to replace the placeholder with. Defined as `variable name` = `value` pairs in the following list:

* controller_name = `BeerController`

## Task Description
Your task is to add a PATCH operation to the Spring MVC Controller `${controller_name}`.
Once all the Java code is implemented, the OpenAPI documentation should be updated to reflect the changes.
Use guidelines from the file `.junie/guidelines.md`.

### Task Steps
* Add a @PatchMapping annotation to the `${controller_name}`
* Create a new Patch Operation DTO using the naming convention <EntityName>PatchDto.
* The new patch DTO will not have any NotNull or NotBlank Constraints.
* Add an update operation to the Mapstruct mapper which ignores null values using
  `@BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)` on the update method
  of the mapper.
* Create a new service method which will update an existing entity using the values of the Patch DTO.
* Add additional mapper, service and MockMVC tests to test the patch operation.
* Update the OpenAPI documentation for the new operation and DTO.
* Update tests.
* Verify all tests pass.
* Verify OpenAPI specification is valid.
