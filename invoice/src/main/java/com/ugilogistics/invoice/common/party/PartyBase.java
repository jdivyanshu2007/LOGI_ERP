package com.ugilogistics.invoice.common.party;
import jakarta.persistence.MappedSuperclass;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.NotBlank;
@MappedSuperclass
@Data
public class PartyBase{
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long id;
	@NotBlank(message = "Company name cannot be blank")
	private String company;
	private String pan;
	private String gst;
	private String state;
	private String city;
	private String pincode;
	@Email(message = "please enter valid email")
	private String mail;
	@Pattern(
		regexp = "^[6-9][0-9]{9}$",
		message = "please enter valid phone number"
	)
	private String phone;
}
