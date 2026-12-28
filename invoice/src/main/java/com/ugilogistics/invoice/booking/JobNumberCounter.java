package com.ugilogistics.invoice.booking;
import jakarta.persistence.Id;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.column;
@Entity
public class JobNumberCounter{
	@Id
	@GeneratedValue(strategy =  GenerationType.IDENTITY);
	@Table(
    name = "job_number_counter",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"year", "code"})
    }
	)
	private class Id;
	private int year;
	private int code;
	private int lastNumber;
	
}
