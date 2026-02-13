import { NavLink, useNavigate } from "react-router-dom";

// import {useAuth} from "../../context/auth"


export default function Main(){
// const [auth,setAuth]= useAuth();
//const navigate = useNavigate();
// const logout = () =>{
//   setAuth({user:null,token:"",refreshToken:""});  
//   localStorage.removeItem("auth");
//   navigate("/login")
// }

//const loggedIn = auth.user !== null && auth.token && auth.refreshToken;

    return(
        <div>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
  <NavLink className="navbar-brand" to="#">Navbar</NavLink>
  <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
    <span className="navbar-toggler-icon" />
  </button>
  <div className="collapse navbar-collapse" id="navbarNav">
    <ul className="navbar-nav">
      <li className="nav-item active">
        <NavLink className="nav-link" to="/">Home <span className="sr-only">(current)</span></NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/login">Login</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to="/register">Register</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link disabled" to="#">Disabled</NavLink>
      </li>
    </ul>
  </div>
  
  <div className="dropdown">
    <li>
     <a className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
      {/* {auth?.user?.name? auth.user.name:auth.user.username} */}User
    </a> 
    <ul className="dropdown-menu">
        <li>
        <NavLink className="nav-link " to="/dashboard">DashBoard</NavLink>
        </li>
        <li>
            <a className="nav-link" href="">logout</a>
        </li>
    </ul>
    </li>
  </div>
</nav>


        </div>
    )
}