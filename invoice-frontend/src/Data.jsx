import { DataGrid, GridCell } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import {useState} from "react";
function Data({data,party,search,columns,row}){
	const paginationModel = { page: 0, pageSize: 5 };
	return(
		<Paper sx={{ height: 400, width: '100%' }}>
			  <DataGrid
				columns={columns}
				rows = {data}
				initialState={{ pagination: { paginationModel } }}
				pageSizeOptions={[5, 10]}
				checkboxSelection
				sx={{ border: 0 }}
				/>
		</Paper>
	);
}
export default Data;
