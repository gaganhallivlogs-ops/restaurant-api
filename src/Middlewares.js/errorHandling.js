const errorHandler = (err,req,res,next) => {
     console.error("Error:",err.message);
     res.status(err.ststus || 500).json({
        sucess: false,
        message: err.message || "Oops! Something went wrong!",
     });
};

export default errorHandler;