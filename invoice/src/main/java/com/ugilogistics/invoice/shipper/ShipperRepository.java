package com.ugilogistics.invoice.shipper;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;

public interface ShipperRepository extends JpaRepository<Shipper,Long>{
	List<Shipper> findByCompanyStartingWithIgnoreCase(String Company);

	
}
