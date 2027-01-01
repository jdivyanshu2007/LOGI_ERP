package com.ugilogistics.invoice.booking.Carrier;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import jakarta.validation.Valid;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/carrier")
public class CarrierController {
	private final CarrierRepository carrierRepository;
	public CarrierController(CarrierRepository carrierRepository){
		this.carrierRepository = carrierRepository;
	}
	@PostMapping
	ResponseEntity<String> createCarrier(@Valid @RequestBody Carrier carrier){
		carrierRepository.save(carrier);
		return ResponseEntity.status(201).body(carrier.getVesselOrFlightOrTransportName()+"created Successfully");
	}
}

