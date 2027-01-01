import LOGO from "../assets/logo.png"
import styles from "./NavBar.module.css"
import {BrowserRouter,Routes,Route,Link} from 'react-router';
function Home(){
	return(
		<h1>HELLO</h1>
	);
}
function NavBar(){
	return(
		<>
			<BrowserRouter>
				   <div className={styles.topnav} id="myTopnav">
						 <Link to = "/home">HOME</Link>
						 <a href="#about" className={styles.active}>MASTER</a>
						 <a href = "#">BOOKING</a>
						 <a href="#contact">INVOICE</a>
						 <a href="https://erp.ugilogistics.in/">EDOCS</a>
						 <a href="#contact">REPORT</a>
				   </div>
				   <Routes>
						<Route path = "/home" element = {<Home/>} />
				   </Routes>
			</BrowserRouter>
		</>
   );
}
export default NavBar;
