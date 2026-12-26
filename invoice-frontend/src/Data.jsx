import { DataGrid, GridCell } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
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
					<button>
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
function Data({data}){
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
