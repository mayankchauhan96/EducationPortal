package com.robotics.education.lead;

import jakarta.validation.Validation;
import jakarta.validation.ConstraintViolation;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.Test;

import java.util.Set;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class DemoRequestCreateRequestTest {
    private Set<ConstraintViolation<DemoRequestCreateRequest>> validate(DemoRequestCreateRequest request) {
        try (ValidatorFactory factory = Validation.buildDefaultValidatorFactory()) {
            return factory.getValidator().validate(request);
        }
    }

    @Test
    void allowsOptionalContactNameAndEmailWhenSchoolAndPhoneAreProvided() {
        var request = new DemoRequestCreateRequest(null, "Example School", "", "7895732875",
            null, null, null, null, null);

        assertTrue(validate(request).isEmpty());
    }

    @Test
    void requiresOnlySchoolNameAndPhone() {
        var request = new DemoRequestCreateRequest(null, " ", null, " ",
            null, null, null, null, null);

        Set<String> invalidFields = validate(request).stream()
            .map(violation -> violation.getPropertyPath().toString())
            .collect(Collectors.toSet());

        assertEquals(Set.of("schoolName", "phone"), invalidFields);
    }
}
