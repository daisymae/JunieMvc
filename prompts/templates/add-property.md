# Placeholders Definitions.
The following key value pairs are used to replace placeholders in the prompt. Format variable defines the variable name, and
value defines the value to replace the placeholder with. Defined as `variable name` = `value` pairs in the following list:

* entity_name = `FooEntity`
* property_name = `page`
* property_type = `type`

## Task Description
Your task is to add a property to the entity of `${property_name}` with a type of `${property_type}`.
Once all the Java code is implemented, the OpenAPI documentation should be updated to reflect the changes.
Use guidelines from the file `.junie/guidelines.md`.

### Task Steps
* Update `${entity_name}` entity with a new property `${property_name}` of type `${property_type}`.
* Update `${entity_name}Dto` with a new property `${property_name}` of type `${property_type}`.
* Update the OpenAPI documentation with the new property `${property_name}` of type `${property_type}`.
* Update the Mappers for the `${entity_name}` entity.
* Update the create and update methods in the service as needed for the new property `${property_name}`.
* Update Flyway Migration scripts.
* Update the tests.
* Verify all tests pass.
* Verify OpenAPI documentation passes validation test.