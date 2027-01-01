package com.ugilogistics.invoice.booking.Carrier;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface CarrierRepository extends JpaRepository<Carrier,Long>{
	public List<Carrier> findByVesselFlightTransportNameStartsWithIgnoreCase(String vessel);
}
