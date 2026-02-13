import AdForms from "../../../components/forms/AdForms";
import Sidebar from "../../../components/nav/Sidebar";

export default function RentHouse(){
    return(
        <div>
            <h1 className="display-1 bg-primary text-light p-5">Rent House</h1>
            <Sidebar />
            <div className="container mt-2">
                <AdForms action="Rent" type="House" />
            </div>
        </div>
    )
}