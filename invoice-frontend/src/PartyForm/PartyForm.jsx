import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {useState} from 'react';

function PartyForm({title}){ 
	const url = title === "CONSIGNEE" ? "http://localhost:8080/api/consignee" : "http://localhost:8080/api/shipper";
	const[party,setParty] = useState({
		 city:"",
		 company:"",
		 gst:"",
		 mail:"",
		 pan:"",
		 phone:"",
		 pincode:"",
		 state:""
	});
	const handleChange = (e) => {
		setParty({
			...party,
			[e.target.name]:e.target.value
		})
	}
	const handleSubmit = async(e) => {
		e.preventDefault();
		try{
			const response = await fetch( `${url}`,{
				method:"POST",
				headers:{
					'Content-Type':'application/json'
				},
				body:JSON.stringify(party)
			});
			if(!response.ok){
				throw new Error('failed to save detail');
			}
			const result = await response.text();
			alert(result);
		}catch(error){
			console.log("ERROR:",error);
			alert("something went wrong")
		}finally{
				setParty(
				{
						 city:"",
						 company:"",
						 gst:"",
						 mail:"",
						 pan:"",
						 phone:"",
						 pincode:"",
						 state:""
				}
			);
		}
	}
	return(
	<>
		 <Box
		  component="form"
		  sx={{ '& > :not(style)': { m: 1, width: '25ch' },
				'& fieldset':{border:"solid black 1px"}
			}}
		  noValidate
		  autoComplete="off"
		  onSubmit = {handleSubmit}
		>
			 <h1>{title}</h1>
			 <TextField id="outlined-basic" label="Company" variant="outlined" name = "company" onChange = {handleChange} value = {party.company} />
			 <TextField id="outlined-basic" label="Phone" variant="outlined" name = "phone" onChange = {handleChange} value = {party.phone}/>
			 <TextField id="outlined-basic" label="Mail" variant="outlined" name = "mail" onChange = {handleChange} value = {party.mail}/>
			 <TextField id="outlined-basic" label="City" variant="outlined"  name = "city" onChange = {handleChange} value = {party.city}/>
			 <TextField id="outlined-basic" label="State" variant="outlined" name = "state"onChange = {handleChange} value = {party.state}/>
			 <TextField id="outlined-basic" label="Pincode" variant="outlined" name = "pincode" onChange = {handleChange} value = {party.pincode}/>
			 <TextField id="outlined-basic" label="Gst" variant="outlined" name = "gst"onChange = {handleChange} value = {party.gst}/>
			 <TextField id="outlined-basic" label="Pan" variant="outlined" name = "pan" onChange = {handleChange} value = {party.pan}/>
			 <Button variant="contained" endIcon={<SendIcon />} type = "submit">
					UPLOAD
			</Button>
		</Box>
	</>
	)
}
export default PartyForm;
