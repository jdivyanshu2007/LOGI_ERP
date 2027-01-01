package com.ugilogistics.invoice.booking.Carrier;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;
import java.time.LocalDate;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
@Data
@Entity
public class Carrier{
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	String vesselFlightNo;
	private String vesselOrFlightOrTransportName;
	private String carrierName;
	private LocalDate etd;
	private LocalDate eta;
	private String portOfDeparture;
	private String portOfArrival;
	private String placeOfDelivery;
}
