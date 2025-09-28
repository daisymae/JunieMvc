package com.cherylorcutt.juniemvc.repositories;

import com.cherylorcutt.juniemvc.entities.Customer;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class CustomerRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private CustomerRepository customerRepository;

    @Test
    void findByEmail_ShouldReturnCustomer_WhenEmailExists() {
        // given
        Customer customer = Customer.builder()
                .name("Test Customer")
                .email("test@example.com")
                .phoneNumber("123-456-7890")
                .addressLine1("123 Main St")
                .city("Springfield")
                .state("IL")
                .zipCode("62704")
                .build();
        entityManager.persist(customer);
        entityManager.flush();

        // when
        Optional<Customer> found = customerRepository.findByEmail("test@example.com");

        // then
        assertThat(found).isPresent();
        assertThat(found.get().getName()).isEqualTo("Test Customer");
        assertThat(found.get().getEmail()).isEqualTo("test@example.com");
        assertThat(found.get().getPhoneNumber()).isEqualTo("123-456-7890");
    }

    @Test
    void findByEmail_ShouldReturnEmpty_WhenEmailDoesNotExist() {
        // when
        Optional<Customer> found = customerRepository.findByEmail("nonexistent@example.com");

        // then
        assertThat(found).isEmpty();
    }

    @Test
    void save_ShouldPersistCustomer() {
        // given
        Customer customer = Customer.builder()
                .name("New Customer")
                .email("new@example.com")
                .phoneNumber("987-654-3210")
                .addressLine1("456 Oak Ave")
                .city("Springfield")
                .state("IL")
                .zipCode("62704")
                .build();

        // when
        Customer saved = customerRepository.save(customer);

        // then
        assertThat(saved.getId()).isNotNull();
        assertThat(saved.getName()).isEqualTo("New Customer");
        assertThat(saved.getEmail()).isEqualTo("new@example.com");
        assertThat(saved.getPhoneNumber()).isEqualTo("987-654-3210");
        
        // verify it's in the database
        Customer found = entityManager.find(Customer.class, saved.getId());
        assertThat(found).isNotNull();
        assertThat(found.getName()).isEqualTo("New Customer");
    }
}