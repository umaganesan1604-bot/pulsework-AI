import Pothole from "../model/Pothole.js";

//get all students
export const getPotholes=async(req,res)=>{
    const pothole=await Pothole.find();
    res.json(pothole);
} 

// add Detection
 export const addPothole=async(req,res)=>{
    const pothole=await Pothole.insertOne(req.body);
    res.status(201).json(pothole);

}
//get one report
export const getPothole=async(req,res)=>{
    const pothole=await Pothole.findById(req.params.id);
    if(!pothole){
        res.status(404).json({"message":"Pothole not found"});
    } else {
        res.status(200).json(pothole);
    }
}

//update report
export const updatePothole=async(req,res)=>{
    const pothole=await Pothole.findByIdAndUpdate(req.params.id,req.body)
    if(!pothole){
        return res.status(404).json({"message":"Pothole not found"});                              
    } 
        res.status(201).json(pothole);
    
}   

//delete report
export const deletePothole=async(req,res)=>{
    const pothole=await Pothole.findByIdAndDelete(req.params.id);       
    if(!pothole){
         return res.status(404).json({"message":"Pothole not found"});
    }                 
           res.status(200).json({"message":"Pothole deleted successfully"});

}
