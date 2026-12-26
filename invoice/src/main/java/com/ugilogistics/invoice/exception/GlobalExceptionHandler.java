import java.util.*;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.MethodArgumentNotValidException;
@RestControllerAdvice
public class GlobalExceptionHandler{
	@ExceptionHandler(MethodArgumentNotValidException.class)
	public Map<String,String> handleValidationError(MethodArgumentNotValidException exception){
		Map<String,String> Errors = new HashMap<>();
		exception.getBindingResult().getFieldErrors().forEach(error -> Errors.put(error.getField(),error.getDefaultMessage()));
		return Errors;
	}
}
