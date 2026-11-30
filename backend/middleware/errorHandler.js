

const errorHandler = (err,req,res,next) => {
       console.log(err.message);
       const statusCode = err.message || 500;
       
       res.status(statusCode).json({"message":err.messsage||"Internal Server Error",
        "success":false
       });
       }



export default errorHandler
