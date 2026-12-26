package com.ugilogistics.invoice.consignee;
import java.util.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ConsigneeRepository extends JpaRepository<Consignee,Long>{
	List<Consignee> findByCompanyStartingWithIgnoreCase(String Consignee);
}
