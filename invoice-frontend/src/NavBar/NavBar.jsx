import LOGO from "../assets/logo.png"
import styles from "./NavBar.module.css"
function NavBar() {
	return(
	  <div className={styles.topnav} id="myTopnav">
			 <a href="#home">HOME</a>
			 <a href="#about" className={styles.active}>MASTER</a>
			 <a href = "#">BOOKING</a>
			 <a href="#contact">INVOICE</a>
			 <a href="https://erp.ugilogistics.in/">EDOCS</a>
			 <a href="#contact">REPORT</a>
	   </div>
   );
}
export default NavBar;
