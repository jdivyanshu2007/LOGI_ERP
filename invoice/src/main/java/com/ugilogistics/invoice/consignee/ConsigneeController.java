package com.ugilogistics.invoice.consignee;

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
@RequestMapping("/api/consignee")
public class ConsigneeController{
	private final ConsigneeRepository consigneeRepository;
	public ConsigneeController(ConsigneeRepository consigneeRepository){
		this.consigneeRepository = consigneeRepository;
	}
	@GetMapping
	public ResponseEntity<List<Consignee>> getConsignees(){
		return ResponseEntity.ok(consigneeRepository.findAll());
	}
	@PostMapping
	public ResponseEntity<String> createConsignee(@Valid @RequestBody Consignee consignee){
		consigneeRepository.save(consignee);
		return ResponseEntity.status(201).body(consignee.getCompany()+" created successfully");
	}
	@GetMapping("/{Company}")
	public ResponseEntity<List<Consignee>> getConsignees(@PathVariable String Company){
		List<Consignee> consignee = consigneeRepository.findByCompanyStartingWithIgnoreCase(Company);
		if(consignee == null){
			return ResponseEntity.notFound().build();
		}
		return ResponseEntity.ok(consignee);
	}
	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteConsignee(@PathVariable Long id){
		Consignee consignee = consigneeRepository.findById(id).orElse(null);
		if(consignee != null){
			String consigneeName = consignee.getCompany();
			consigneeRepository.delete(consignee);
			return ResponseEntity.noContent().build();
		}
		return ResponseEntity.notFound().build();
	}
	@PutMapping("/{id}")
	public ResponseEntity<Consignee> updateConsignee(@PathVariable Long id,@Valid @RequestBody Consignee updatedConsignee){
		
		Consignee consignee = consigneeRepository.findById(id).orElse(null);
		
		if(consignee != null){
			consignee.setCompany(updatedConsignee.getCompany());
			consignee.setGst(updatedConsignee.getGst());
			consignee.setPan(updatedConsignee.getPan());
			consignee.setMail(updatedConsignee.getMail());
			consignee.setPhone(updatedConsignee.getPhone());
			consignee.setPincode(updatedConsignee.getPincode());
			consignee.setState(updatedConsignee.getState());
			consignee.setCity(updatedConsignee.getCity());
			consigneeRepository.save(consignee);
			return ResponseEntity.ok(consignee);
		}
		return ResponseEntity.notFound().build();
	}
} 
