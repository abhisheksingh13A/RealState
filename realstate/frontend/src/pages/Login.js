import React, { useState } from 'react'
import axios from 'axios'

import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/auth';


const Login = () => {
const [auth,setAuth] = useAuth()

const[email,setEmail]= useState("");
const[password,setPassword]=useState("");
const [loading,setLoading] = useState(false);

const navigate = useNavigate()




  const handleSubmit = async (e)=>{
    e.preventDefault();
    try {
      // console.table({email,password});
      setLoading(true);
      const {data} = await axios.post(`/login`,{email,password});
      if(data?.error){
        setAuth(data);
        localStorage.setItem('auth',JSON.stringify(data))
        toast.error(data.error);
        setLoading(false);
      }else{
        toast.success("Login Successfully")
      setLoading(false)
      navigate("/")
      }
    } catch (error) {
      console.log(error)
      toast.error("Something went wrong! Try again");
      setLoading(false)
    }
  }
  return (
    <div>
      <div className='container'>
      <div className='row'>
        <div className='col-lg-4 offset-lg-4'>
          <form onSubmit={handleSubmit} >
            <input type='text' placeholder='Enter your Email ' className='form-control mb-4' required autoFocus value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <input type='password' placeholder='Enter your Password ' className='form-control mb-4' required autoFocus value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button className='btn btn-primary col-12 mb-4'>{loading ? "Waiting...." : "Login"}</button>
          </form>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Login