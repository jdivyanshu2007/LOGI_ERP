package com.ugilogistics.invoice.booking;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;
import java.time.LocalDate;
@Data
@Entity
class Carrier{
	@Id
	private Long id;
	private String vesselOrFlightOrTransportName;
	private String carrierName;
	private LocalDate etd;
	private LocalDate eta;
	private String portOfDeparture;
	private String portOfArrival;
	private String placeOfDelivery;
}
