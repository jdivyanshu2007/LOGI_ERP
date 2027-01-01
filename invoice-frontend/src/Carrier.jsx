import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import styles from "./Booking.module.css"
import {useState} from "react"
function Carrier(){
	const [value,setValue] = useState({
		vesselFlightNo:"",
		vesselOrFlightOrTransportName:"",
		carrierName:"",
		etd:"",
		eta:"",
		portOfDeparture:"",
		portOfArrival:"",
		placeOfDelivery:"",
			
	});
	const handleChange = (e) =>{
		setValue({
			...value,
			[e.target.name]:e.target.value
		})
		
	}
	const handleSubmit = (e) => {
		e.preventDefault();
		const response = fetch("http://localhost:8080/api/carrier",{
				method:"POST",
				headers:{
					"Content-Type":"application/json"
				},
				body:JSON.stringify(value)
		});
		
	}
	return(
		<>
			<h1>Vessel Master</h1>
			<Box 
			 component="form"
			  sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
			  noValidate
			  autoComplete="off"
			  onSubmit = {handleSubmit}
			>
				<TextField label = "Vessel / Flight Name"  helperText = "Vessel / Flight / Transport " name = "vesselOrFlightOrTransportName" onChange = {handleChange}/>
				<TextField label = "Vessel / Flight No"  helperText = "Vessel / Flight / Transport No" name = "vesselFlightNo" onChange = {handleChange}/>
				<TextField label = "Carrier Name"  helperText = "CarrierName" name = "vesselOrFlightOrTransportName" onChange = {handleChange}/>
				<TextField label = "Port Of Departure"  helperText = "Port Of Departure" name = "portOfDeparture" onChange = {handleChange}/>
				<TextField label = "Port Of Arrival"  helperText = "Port Of Arrival" name = "portOfArrival" onChange = {handleChange}/>
				<TextField label = "Port Of Delivery"  helperText = "Port Of Delivery" name = "placeOfDelivery" onChange = {handleChange}/>
						<LocalizationProvider dateAdapter={AdapterDayjs}  name = "etd">
							<DatePicker label = "ETD" onChange = {(e) => {setValue({...value,etd:e.format("YYYY-MM-DD")})}} />
				</LocalizationProvider>
						<LocalizationProvider dateAdapter={AdapterDayjs}  name = "eta" >
							<DatePicker label = "ETA" onChange = {(e) => {setValue({...value,eta:e.format("YYYY-MM-DD")})}}/>
				</LocalizationProvider>
				<br/>
				<Button type = "submit" variant="contained" sx = {{width:"47px" , height:"55px"}}>Submit</Button>
				
			</Box>
		</>
		
	);
}
export default Carrier;
