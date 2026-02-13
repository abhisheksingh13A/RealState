import AdForms from "../../../components/forms/AdForms";
import Sidebar from "../../../components/nav/Sidebar";

export default function SellHouse(){
    return(
        <div>
            <h1 className="display-1 bg-primary text-light p-5">Sell House</h1>
            <Sidebar />
            <div className="container mt-2">
                <AdForms action="Sell" type="House" />
            </div>
        </div>
    )
}