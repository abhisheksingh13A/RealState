import { useState } from "react"
import GooglePlacesAutocomplete from "react-google-autocomplete"
import { GOOGLE_PLACES_KEY } from "../../Config"
export default function AdForms({action,type}){
 const [ad,setAd] = useState({
    photos:[],
    uploading:false,
    price:"",
    address:"",
    bedrooms:"",
    carpark:"",
    landsize:"",
    type:"",
    title:"",
    description:"",
    loading:false,

 })   
    return(
        <div>
            <p>This is ad create from</p>
            <div className="mb-3 from-control">
                <GooglePlacesAutocomplete apiKey={GOOGLE_PLACES_KEY} apiOptions="au" selectProps={{defaultInputValue: ad?.address,
                    placeholder:"Search for address..",
                    onChange:(data)=>console.log(data),
                }}/>
            </div>
        </div>
    )
}