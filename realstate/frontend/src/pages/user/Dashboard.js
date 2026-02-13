import Sidebar from "../../components/nav/Sidebar";
import { useAuth } from "../../context/auth"

export default function Dashboard(){
    const [auth,setAuth] = useAuth();
    return(
        <div>
           <h1> Dashboard</h1>
            <Sidebar />
        </div>
    )
}