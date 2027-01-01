import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import Stack from '@mui/material/Stack';
import Animations from "../Animations";
import Data from "../Data"
import Radio from '@mui/material/Radio';
import {useState} from "react";
import { DataGrid, GridCell } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';

function SearchParty(){
	const [selectedValue, setSelectedValue] = useState("SHIPPER");
	const [loading,setLoading] = useState(0);
	const [result,setResult] = useState([]);
	const [query,setQuery] = useState("");
	const [row,setRow] = useState(result);


	async function handleDelete(id){
		const confirmDelete = window.confirm(
			"are you sure you want to delete this record?"
		)
		if(!confirmDelete){
			return;
		}
		const url = selectedValue ===  "SHIPPER" ? `http://localhost:8080/api/shipper/${id}` : `http://localhost:8080/api/consignee/${id}`;
		const url1 = selectedValue ===  "SHIPPER" ? `http://localhost:8080/api/shipper/${query}` : `http://localhost:8080/api/consignee/${query}`;
		try{
			const reponse = await fetch(`${url}`,{
					method:"DELETE",
					headers:{
						"Content-Type":"application/json"
					}
			});
			const response1 = await fetch(`${url1}`,{
					method:"GET",
					headers:{
						"Content-Type":"application/json"
					}
			});
			if(!response1.ok){
				throw new Error("something went wrong");
			}
			setResult(await response1.json())
		}catch(error){
			alert(error);
		}
	}
	const columns = [
			{ field: 'city', headerName: 'City', width: 130 },
			{ field: 'company', headerName: 'Company', width: 130 },
			{ field: 'gst', headerName: 'GST', width: 130 },
			{ field: 'id', headerName: 'ID', width: 70 },
			{ field: 'mail', headerName: 'Mail', width: 180 },
			{ field: 'pan', headerName: 'PAN', width: 160 },
			{ field: 'phone', headerName: 'Phone', width: 160 },
			{ field: 'pinCode', headerName: 'Pin Code', width: 160 },
			{ field: 'state', headerName: 'State', width: 160 },
			{ field: 'actions', headerName:'Actions' ,width:200,renderCell:(params) => {
				return(
						<>
							<button onClick = {() => handleDelete(params.row.id)}>
								<i class="fa-solid fa-trash-can"></i>
							</button>
							<button>
								<i class="fa-solid fa-pen-to-square"></i>
							</button>
						</>
					);
				}
			}
	];
	const handleChange = async (e) => {
		const value = e.target.value;
		setSelectedValue(value);
		const url = value === "SHIPPER" ? `http://localhost:8080/api/shipper/${query}` : `http://localhost:8080/api/consignee/${query}`;
		console.log(url);
		try{
			setLoading(1);
			const response = await fetch(`${url}`,{
					method:"GET",
					headers:{
						"Content-Type":"application/json"
					},
			});
			if(!response.ok){
				throw new Error("something went Wrong");
			}
			setResult(await response.json());
			console.log(query);
			setLoading(0);
		}catch(error){
			console.log("ERROR:",error);
		}finally{
			setLoading(0);
		}
	};
	const handleSearch = async (e) => {
		setQuery(e.target.value);
		const url = selectedValue === "SHIPPER" ? `http://localhost:8080/api/shipper/${e.target.value}` : `http://localhost:8080/api/consignee/${e.target.value}`;
		try{
			setLoading(1);
			const response = await fetch(`${url}`,{
					method:"GET",
					headers:{
						"Content-Type":"application/json"
					},
			});
			if(!response.ok){
				throw new Error("something went Wrong");
			}
			setResult(await response.json());
			console.log(query);
			setLoading(0);
		}catch(error){
			console.log("ERROR:",error);
		}
		
	};
	return(
	<>
		<Box
		  component="form"
		  sx={{ '& > :not(style)': { m: 1, width: '90%' ,display:"flex"} }}
		  noValidate
		  autoComplete="off"
		>
		<h1>SEARCH CONSIGNEE/SHIPPER</h1>
		<TextField fullWidth label="SEARCH COMPANY NAME" id="fullWidth" sx={{
				"& fieldset": {
					border: "solid black 1px",
				}
			}}
			onChange = {handleSearch}
			value = {query}
		/>
		<div>
		  <label>SHIPPER</label>
		  <Radio
			checked={selectedValue === "SHIPPER"}
			onChange={handleChange}
			value="SHIPPER"
			name="radio-buttons"
			slotProps={{ input: { 'aria-label': "SHIPPER" } }}
		  />
		  <label>CONSIGNEE</label>
		  <Radio
			checked={selectedValue === "CONSIGNEE"}
			onChange={handleChange}
			value="CONSIGNEE"
			name="radio-buttons"
			slotProps={{ input: { 'aria-label': "CONSIGNEE" } }}
		  />
		</div>
		 <Button variant="contained" type = "submit" >
					<i className="fa-solid fa-magnifying-glass"></i>
					SEARCH
		</Button>
		</Box>
		{loading == 1 && <Animations/>}
		{loading == 0 && <Data data = {result}  search = {query} columns = {columns} row = {row}/>}
	</>
	);
}
export default SearchParty;
