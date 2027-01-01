import LOGO from "./assets/logo.png"
import styles from "./NavBar/NavBar.module.css"
import Master from "./Master.jsx"
import Booking from "./Booking.jsx"
import Carrier from "./Carrier.jsx"
import {BrowserRouter,Routes,Route,NavLink} from 'react-router';
function Home(){
	return(
		<h1>HELLO</h1>
	);
}
function App(){
	return(
		<>
			<img src = {LOGO}></img>
			<BrowserRouter>
				   <div className={styles.topnav} id="myTopnav">
						 <NavLink to = "/home" className={({isActive}) => isActive ? styles.active : ""} >HOME</NavLink>
						 <NavLink to="/master" className={({isActive}) => isActive ? styles.active : ""}>MASTER</NavLink>
						 <NavLink to = "/booking" className={({isActive}) => isActive ? styles.active : ""}>BOOKING</NavLink>
						 <NavLink to="#contact" >INVOICE</NavLink>
						 <NavLink to="https://erp.ugilogistics.in/">EDOCS</NavLink>
						 <NavLink to="#contact">REPORT</NavLink>
				   </div>
				   <Routes>
						<Route path = "/home" element = {<Home/>} />
						<Route path = "/master" element = {<Master/>} />
						<Route path = "/booking" element = {<Booking/>} />
						<Route path = "/booking/vesselMaster" element = {<Carrier/>} />
						
				   </Routes>
			</BrowserRouter>
		</>
   );
}
export default App;
