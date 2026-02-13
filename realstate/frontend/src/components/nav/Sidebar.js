import { NavLink } from "react-router-dom";

export default function Sidebar(){
    return(
        <div>
          <ul className="nav nav-tabs">
  
  <li className="nav-item">
    <NavLink className="nav-link" to="/dashboard" active>Dashboard</NavLink>
  </li>
  <li className="nav-item">
    <NavLink className="nav-link" to="/ad/create">CreateAd</NavLink>
  </li>
 
</ul>

        </div>
    )
}