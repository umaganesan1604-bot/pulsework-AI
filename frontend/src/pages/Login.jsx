import {useState} from "react";
import {loginPothole} from "../services/PotholeApi";


function Login(){
  const [potholeId,setPotholeId]=useState("");
  const [password,setPassword]=useState("");

const handleLogin=async(e)=>{
  e.preventDefault();
  try{  
    const response=await loginPothole({potholeId:potholeId,password:password});
    alert(response.message);
  }
  catch(error){
    alert(error.response?.data?.message || error.message);
  }
};

  return(
    <form onSubmit={handleLogin}>
      <h2>Pothole Login</h2>
      <input
      type="potholeId"
      placeholder="Enter Pothole ID"
      value={potholeId}
      onChange={(e)=>setPotholeId(e.target.value)}
      />

      <input
      type="password"
      placeholder="Enter Password"
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
    
    </form>
  );

  

};
export default Login;