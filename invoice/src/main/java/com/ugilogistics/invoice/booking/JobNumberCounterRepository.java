import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import jakarta.persistence.LockModeType;
import jave.util.*;
public class JobNumberCounterRepository extends JpaRepository<JobNumberCounter,Long>{
	@Lock(LockType.PESSIMISTIC_WRITE)
	Optional<JobNumberCounter> findByYearAndCode(int year , int code);
}
