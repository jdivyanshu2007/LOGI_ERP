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
import {useEffect} from "react";
import Data from "./Data.jsx"
import Autocomplete from '@mui/material/Autocomplete';
 
const columns = [
    { field: 'carrierName', headerName: 'Carrier Name', width: 170 },
    { field: 'eta', headerName: 'ETA', width: 170 },
    { field: 'etd', headerName: 'ETD', width: 170 },
    { field: 'id', headerName: 'ID', width: 100 },
    { field: 'placeOfDelivery', headerName: 'Place Of Delivery', width: 200 },
    { field: 'portOfArrival', headerName: 'Port Of Arrival', width: 170 },
    { field: 'portOfDeparture', headerName: 'Port Of Departure', width: 170 },
    { field: 'vesselFlightNo', headerName: 'Vessel / Flight No', width: 170 },
    { field: 'vesselFlightTransportName', headerName: 'Vessel / Flight Name', width: 200 },
    {
        field: 'actions',
        headerName: 'Actions',
        width: 200,
        renderCell: (params) => (
            <>
                <button onClick={() => handleDelete(params.row.id)}>
                    <i className="fa-solid fa-trash-can"></i>
                </button>
                <button>
                    <i className="fa-solid fa-pen-to-square"></i>
                </button>
            </>
        )
    }
];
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
	const[shipper,setShipper] = useState([]);
	const[consignee,setConsignee] = useState([]);
	const[carrier,setCarrier] = useState([]);
	const[tableData,setTableData] = useState({
		vesselOrFlightOrTransportName:"",
		vesselFlightNo:"",
		carrierName:"",
		portOfDeparture:"",
		portOfArrival:"",
		placeOfDelivery:"",
		etd:"",
		eta:""
	});
	const[row,setRow] = useState([]);
	useEffect(()=>{
		const fetchShipper = async () => {
			try{
				let shipperData = await fetch("http://localhost:8080/api/shipper")
				let consigneeData = await fetch("http://localhost:8080/api/consignee")
				let carrierData = await fetch("http://localhost:8080/api/carrier")
				if(!shipperData.ok){
					throw Error("shipper api is not working");
				}
				if(!consigneeData.ok){
					throw Error("shipper api is not working");
				}
				if(!carrierData.ok){
					throw Error("carrier api not working");
				}
				shipperData = await shipperData.json();
				consigneeData = await consigneeData.json();
				carrierData = await carrierData.json();
				setShipper(shipperData);
				setConsignee(consigneeData);
				setCarrier(carrierData);
			}catch(error){
				alert(error)
				alert(error)
			}
		}
		fetchShipper();
	},[]
	)
	const  handleChange = async (newValue) => {
		console.log(`http://localhost:8080/api/carrier/${newValue.vesselFlightTransportName}`);
		try{
			const response = await fetch(`http://localhost:8080/api/carrier/${newValue.vesselFlightTransportName}`,{
					method:"GET",
					headers:{
						"Content-Type":"application/json"
					}
			});
			setRow(await response.json());
			console.log(await response);
			if(!response.ok){
				throw Error("its an error");
			}

		}catch(error){
			alert(error);
		}
	}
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
			  autoComplete="on"
			>
				<Autocomplete
					options={shipper}
					getOptionLabel={(option) => option.company || ""}
					sx={{ width: '25ch', display: 'inline-flex', m: 1 }}
					renderInput={(params) => (
						<TextField
							{...params}
							label="Shipper"
							helperText="Please Select Shipper"
							variant="filled"
						/>
					)}
				/>
				<Autocomplete
					id="CONSIGNEE_SELECT"
					options={consignee}
					getOptionLabel={(option) => option.company || ""}
					sx={{ width: '25ch', display: 'inline-flex', m: 1 }}
					renderInput={(params) => (
						<TextField
							{...params}
							label="Consignee"
							helperText="Please Select Consignee"
							variant="filled"
						/>
					)}
				/>

				<Autocomplete
					id="CONSIGNEE_SELECT_NOTIFY"
					options={consignee}
					getOptionLabel={(option) => option.company || ""}
					sx={{ width: '25ch', display: 'inline-flex', m: 1 }}
					renderInput={(params) => (
						<TextField
							{...params}
							label="Notify Party"
							helperText="Please Select Notify Party"
							variant="filled"
						/>
					)}
				/>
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
				

				<Autocomplete
					id="CARRIER_SELECT"
					options={carrier}
					getOptionLabel={(option) => option.vesselFlightTransportName || ""}
					sx={{ width: '25ch', display: 'inline-flex', m: 1 }}
					    onChange={(event, newValue) => {
							if (newValue) {
								handleChange(newValue);
							}
					}}
					renderInput={(params) => (
						<TextField
							{...params}
							label="VESSEL"
							helperText="Please Select VESSEL"
							variant="filled"
							onChange = {handleChange}
						/>
					)}
				/>
				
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
			
			<Data data = {row} columns = {columns}/>

		</>
	);
}
export default Booking;
