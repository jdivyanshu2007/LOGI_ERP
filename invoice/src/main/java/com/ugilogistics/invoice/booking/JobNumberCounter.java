package com.ugilogistics.invoice.booking;
import jakarta.persistence.Id;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;
import jakarta.persistence.*;
import lombok.Data;
@Entity
@Data
@Table(
    name = "job_number_counter",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"year", "code"})
    }
)
public class JobNumberCounter{
	@Id
	@GeneratedValue(strategy =  GenerationType.IDENTITY)
	private Long Id;
	private String type;
	private int year;
	private int code;
	private int lastNumber;	
}
