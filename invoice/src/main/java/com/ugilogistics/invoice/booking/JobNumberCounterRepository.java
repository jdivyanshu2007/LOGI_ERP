package com.ugilogistics.invoice.booking;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import jakarta.persistence.LockModeType;

public interface JobNumberCounterRepository
        extends JpaRepository<JobNumberCounter, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<JobNumberCounter> findByYearAndCode(int year, int code);
}
