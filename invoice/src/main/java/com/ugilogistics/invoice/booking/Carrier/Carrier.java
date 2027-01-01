package com.ugilogistics.invoice.booking.Carrier;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;
import java.time.LocalDate;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Column;
@Data
@Entity
public class Carrier{
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	String vesselFlightNo;
	@Column(name = "vessel_or_flight_or_transport_name")
	private String vesselFlightTransportName;
	private String carrierName;
	private LocalDate etd;
	private LocalDate eta;
	private String portOfDeparture;
	private String portOfArrival;
	private String placeOfDelivery;
}
