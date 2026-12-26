package com.ugilogistics.invoice.shipper;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class ShipperDataLoader implements CommandLineRunner{
	private final ShipperRepository shipperRepository;
	public ShipperDataLoader(ShipperRepository shipperRepository){
		this.shipperRepository = shipperRepository;
	}
	@Override
	public void run(String... args){
		if(shipperRepository.count() == 0){
			Shipper shipper = new Shipper();
			shipper.setCompany("Nobel hygeine");
			shipper.setState("maharastra");
			shipper.setGst("12334");
			shipper.setCity("mumbai");
			shipper.setPincode("600007");
			shipper.setMail("Nobelhygiene@123");
			shipper.setPhone("90909090909090909");
			shipperRepository.save(shipper);
		}
	}
}
