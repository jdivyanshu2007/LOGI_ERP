import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import styles from "./Booking.module.css";
import {useState} from "react";
 
const Carrier = [
  {
    value: 'USD',
    label: 'Carrier1',
  },
  {
    value: 'EUR',
    label: 'Carrier2',
  },
  {
    value: 'BTC',
    label: 'Carrier3',
  },
  {
    value: 'JPY',
    label: 'Carrier4',
  },
];
const Shipper = [
  {
    value: 'USD',
    label: 'Shipper1',
  },
  {
    value: 'EUR',
    label: 'Shipper2',
  },
  {
    value: 'BTC',
    label: 'Shipper2',
  },
  {
    value: 'JPY',
    label: 'Shipper4',
  },
];
const Consignee = [
  {
    value: 'USD',
    label: 'Consignee1',
  },
  {
    value: 'EUR',
    label: 'Consignee2',
  },
  {
    value: 'BTC',
    label: 'Consignee3',
  },
  {
    value: 'JPY',
    label: 'Consignee4',
  },
]
const Mode = [
  {
    value: 'AIR',
    label: 'AIR',
  },
  {
    value: 'LAND',
    label: 'LAND',
  },
  {
    value: 'SEA',
    label: 'SEA',
  },
  {
    value: 'COURIER',
    label: 'COURIER',
  },
]
const Scope = [
  {
    value: 'AIR',
    label: 'IMPORT',
  },
  {
    value: 'LAND',
    label: 'EXPORT',
  }
]

function Booking(){
	return(
		<>
			<div className = {styles.block}>
				<h1><u><a href = "booking/search">Search Booking</a></u></h1>
				<h1><u><a href = "Booking/vesselMaster">Vessel/Flight Master</a></u></h1>
			</div>
			<Box
			  component="form"
			  sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
			  noValidate
			  autoComplete="off"
			>
				<TextField
				  id="SHIPPER_SELECT"
				  select
				  label="Select"
				  defaultValue="EUR"
				  helperText="Please Select Shipper"
				  variant="filled"
				>
				  {Shipper.map((option) => (
					<MenuItem key={option.value} value={option.value}>
					  {option.label}
					</MenuItem>
				  ))}
				</TextField>
				
				<TextField
				  id="CONSIGNEE_SELECT"
				  select
				  label="Select"
				  defaultValue="EUR"
				  helperText="Please Select Consignee"
				  variant="filled"
				>
				  {Consignee.map((option) => (
					<MenuItem key={option.value} value={option.value}>
					  {option.label}
					</MenuItem>
				  ))}
				</TextField>
				<TextField
				  id="CONSIGNEE_sELECT"
				  select
				  label="Select"
				  defaultValue="EUR"
				  helperText="Notify Party"
				  variant="filled"
				>
				  {Consignee.map((option) => (
					<MenuItem key={option.value} value={option.value}>
					  {option.label}
					</MenuItem>
				  ))}
				</TextField>
				<TextField
				  id="MODE_SELECT"
				  select
				  label="Select"
				  defaultValue="AIR"
				  helperText="Please Select Mode"
				  variant="filled"
				>
				  {Mode.map((option) => (
					<MenuItem key={option.value} value={option.value}>
					  {option.label}
					</MenuItem>
				  ))}
				</TextField>
				<TextField
				  id="MODE_sELECT"
				  select
				  label="Select"
				  defaultValue="AIR"
				  helperText="Scope Of Work"
				  variant="filled"
				>
				  {Scope.map((option) => (
					<MenuItem key={option.value} value={option.value}>
					  {option.label}
					</MenuItem>
				  ))}
				</TextField>
				
				
				<br/>
				<TextField id="filled-basic" label="Invoice No" variant="filled" />
				<LocalizationProvider dateAdapter={AdapterDayjs}>
							<DatePicker label = "Select Invoice Date" />
				</LocalizationProvider>	
				<TextField id="filled-basic" label="Incoterm" variant="filled" />
	
							
				
				<TextField id="filled-basic" label="Place Of Supply" variant="filled" />
				<TextField id="filled-basic" label="Commodity Description" variant="filled" />

				
				<br/>
				
				<TextField id="filled-basic" label="No Of Package" variant="filled" />
				<TextField id="filled-basic" label="Quantity" variant="filled" />
				<TextField id="filled-basic" label="Net Weight" variant="filled" />
				<TextField id="filled-basic" label="Gross Weight" variant="filled" />
				<TextField id="filled-basic" label="Volume" variant="filled" />
				
				<br/>
				
				<TextField
				  id="CARRIER_SELECT"
				  select
				  label= "select"
				  defaultValue="EUR"
				  helperText="Please Select Vessel"
				  variant="filled"
				>
				  {Carrier.map((option) => (
					<MenuItem key={option.value} value={option.value}>
					  {option.label}
					</MenuItem>
				  ))}
				</TextField>
				
				<TextField label = "Vessel / Flight No"  helperText = "Vessel / Flight / Transport No" disabled = {true}/>
				<TextField label = "Carrier Name"  helperText = "Carrier Name" disabled = {true}/>
				<TextField label = "Port Of Departure"  helperText = "Port Of Departure" disabled = {true}/>
				<TextField label = "Port Of Arrival"  helperText = "Port Of Arrival" disabled = {true}/>
				<br/>
				<TextField label = "Place Of Delivery"  helperText = "Place Of Delivery" disabled = {true}/>
				<LocalizationProvider dateAdapter={AdapterDayjs}>
							<DatePicker label = "ETD" disabled = {true}/>
				</LocalizationProvider>
						<LocalizationProvider dateAdapter={AdapterDayjs}>
							<DatePicker label = "ETA"  disabled = {true} />
				</LocalizationProvider>
				
				<TextField id="filled-basic" label="Container No" variant="filled" />
				<TextField id="filled-basic" label="Seal No" variant="filled" />
				<br/>
				
				
				<TextField id="filled-basic" label="Shipping Bill No" variant="filled" />
				<LocalizationProvider dateAdapter={AdapterDayjs}>
							<DatePicker label = "Shipping Bill Date" />
				</LocalizationProvider>
				<TextField id="filled-basic" label="Hawb/Hbl" variant="filled" />
				<TextField id="filled-basic" label="Mawb/Mbl" variant="filled" />
				
				<Button variant="contained" sx = {{width:"47px" , height:"55px"}}>Submit</Button>

			</Box>

		</>
	);
}
export default Booking;
