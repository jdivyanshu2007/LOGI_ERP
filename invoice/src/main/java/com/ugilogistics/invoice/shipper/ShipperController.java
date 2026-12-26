package com.ugilogistics.invoice.shipper;

import java.util.*;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/shipper")
public class ShipperController{
	private final ShipperRepository shipperRepository;
	public ShipperController(ShipperRepository shipperRepository){
		this.shipperRepository = shipperRepository;
	}
	@GetMapping
	public ResponseEntity<List<Shipper>> getShippers(){
		return ResponseEntity.ok(shipperRepository.findAll());
	}
	@PostMapping
	public ResponseEntity<String> createShipper(@Valid @RequestBody Shipper shipper){
		shipperRepository.save(shipper);
		return ResponseEntity.status(201).body(shipper.getCompany()+" created successfully");
	}
	@GetMapping("/{Company}")
	public ResponseEntity<List<Shipper>> getShipper(@PathVariable String Company){
		List<Shipper> shipper = shipperRepository.findByCompanyStartingWithIgnoreCase(Company);
		if(shipper == null){
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(shipper);
	}
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteShipper(@PathVariable Long id){
		Shipper shipper = shipperRepository.findById(id).orElse(null);
		if(shipper != null){
			String shipperName = shipper.getCompany();
			shipperRepository.delete(shipper);
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.notFound().build();
	}
	@PutMapping("/{id}")
	public ResponseEntity<Shipper> updateShipper(@PathVariable Long id,@Valid @RequestBody Shipper updatedShipper){
		
		Shipper shipper = shipperRepository.findById(id).orElse(null);
		
		if(shipper != null){
			shipper.setCompany(updatedShipper.getCompany());
			shipper.setGst(updatedShipper.getGst());
			shipper.setPan(updatedShipper.getPan());
			shipper.setMail(updatedShipper.getMail());
			shipper.setPhone(updatedShipper.getPhone());
			shipper.setPincode(updatedShipper.getPincode());
			shipper.setState(updatedShipper.getState());
			shipper.setCity(updatedShipper.getCity());
			shipperRepository.save(shipper);
			return ResponseEntity.ok(shipper);
		}
		return ResponseEntity.notFound().build();
	}
} 
