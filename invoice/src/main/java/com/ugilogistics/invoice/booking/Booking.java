package com.ugilogistics.invoice.booking;
import com.ugilogistics.invoice.shipper.Shipper;
import com.ugilogistics.invoice.consignee.Consignee;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;
import jakarta.persistence.Column;
import lombok.Data;
import java.util.Date;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import java.time.LocalDate;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.JoinColumn;
import com.ugilogistics.invoice.booking.Carrier.Carrier;

@Entity
@Data
public class Booking{
	@Id
	@GeneratedValue(strategy = 	GenerationType.IDENTITY)
	private Long id;

	private int jobNo;
	
	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private Mode mode;
	
	@ManyToOne
	private Shipper shipper;
	
	@ManyToOne
	private Consignee consignee;
	
	@ManyToOne
	private Consignee notifyParty;
	
	private String placeOfSupply;
	private String invoiceNo;
	private LocalDate invoiceDate;
	private int noOfPackage;
	private int quantity;
	private double grossWeight;
	private double netWeight;
	private String comodityDescription;
	private String shippingBillNo;
	private LocalDate shippingBillDate;
	private String hawbOrHbl;
	private String mawbOrMbl;
	private double volume;
	
	@Column(nullable = true)
	private Double volumeWeight;
	
	@Column(nullable = true)
	private Double taxableWeight;
	
	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private Scope scopeOfWork;
	
	private String incoterm;
	
	@ManyToOne
	private Carrier carrier;
	private String ContainerNo;
	private String sealNo;
	
	
	@PrePersist
	@PreUpdate
	public void generateTaxableWeight(){
		if(mode == Mode.AIR || mode == Mode.COURIER){
			this.volumeWeight = volume/0.006;
			this.taxableWeight = Math.max(volumeWeight,grossWeight);
		}else{
			this.volumeWeight = null;
			this.taxableWeight = null;
		}
	}
}
