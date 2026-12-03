import {useState} from "react";
import {registerPothole} from "../services/PotholeApi";

function Register(){
    const [form,setForm]=useState({
        potholeId:"",
        location:"",
        severity:"",
        status:"",
        description:"",
        detectedDate:"",
        password:"",
    });

    const handleChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await registerPothole(form);
            alert("Pothole registered successfully");
           
        }catch(error){
            alert(error.response?.data?.message || "Error registering pothole");
        }
    };

    return (
        <div>
            <h2>Register Pothole</h2>
            <form onSubmit={handleSubmit}>
                <input

                    type="text"
                    name="potholeId"
                    placeholder="Pothole ID"
                    value={form.potholeId}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={form.location}
                    onChange={handleChange}
                    required
                />
                
                <input
                    type="text"
                    name="severity"
                    placeholder="Severity"
                    value={form.severity}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="status"
                    placeholder="Status"
                    value={form.status}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    required
                />
                <input
                    type="date"
                    name="detectedDate"
                    placeholder="Detected Date"
                    value={form.detectedDate}
                    onChange={handleChange}
                    required
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Register</button>
            </form>
        </div>
    );
}
export default Register;