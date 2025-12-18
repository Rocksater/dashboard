import {Link} from "react-router-dom";

function Navbar(){
    return(
        <ul className="flex flex1 bg-red-400 text-black-400 justify-between">
            <li><Link to="/"> Home</Link> </li>
            <li><Link to="/About"> About</Link> </li>
            <li><Link to="/services"> Services</Link> </li>
            <li><Link to="/About"> About</Link> </li> 
            
        </ul>
    )
}

export default Navbar;


