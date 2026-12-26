import { DataGrid, GridCell } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import {useState} from "react";
function Data({data,party,search}){
	const [row,setRow] = useState(data);
	async function handleDelete(id){
		const confirmDelete = window.confirm(
			"are you sure you want to delete this record?"
		)
		if(!confirmDelete){
			return;
		}
		const url = party ===  "SHIPPER" ? `http://localhost:8080/api/shipper/${id}` : `http://localhost:8080/api/consignee/${id}`;
		const url1 = party ===  "SHIPPER" ? `http://localhost:8080/api/shipper/${search}` : `http://localhost:8080/api/consignee/${search}`;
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
			setRow(await response1.json())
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
	const paginationModel = { page: 0, pageSize: 5 };
	return(
		<Paper sx={{ height: 400, width: '100%' }}>
			  <DataGrid
				columns={columns}
				rows = {row}
				initialState={{ pagination: { paginationModel } }}
				pageSizeOptions={[5, 10]}
				checkboxSelection
				sx={{ border: 0 }}
				/>
		</Paper>
	);
}
export default Data;
