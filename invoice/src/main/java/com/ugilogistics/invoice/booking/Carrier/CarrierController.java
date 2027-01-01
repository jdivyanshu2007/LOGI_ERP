package com.ugilogistics.invoice.booking.Carrier;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PathVariable;
import jakarta.validation.Valid;
import java.util.List;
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
		return ResponseEntity.status(201).body(carrier.getVesselFlightTransportName()+"created Successfully");
	}
	@GetMapping
	ResponseEntity<List<Carrier>> fetchCarriers(){
		List<Carrier> carriers  = carrierRepository.findAll();
		return ResponseEntity.ok(carriers);
	}
	@GetMapping("/{vessel}")
	ResponseEntity<List<Carrier>> fetchCarrier(@PathVariable String vessel){
			List<Carrier> carriers = carrierRepository.findByVesselFlightTransportNameStartsWithIgnoreCase(vessel);
			return ResponseEntity.ok(carriers);
	}
}

