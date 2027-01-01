import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import PartyForm from './PartyForm/PartyForm.jsx'
import LOGO from "./assets/logo.png"
import NavBar from "./NavBar/NavBar.jsx"
import Animations from "./Animations"
import SearchParty from "./SearchParty/SearchParty.jsx"
import './App.css';
function Master() {
  return (
		<>
			<PartyForm title = "SHIPPER"/>
			<PartyForm title = "CONSIGNEE"/>
			<SearchParty/>
		</>
  );
}

export default Master;
