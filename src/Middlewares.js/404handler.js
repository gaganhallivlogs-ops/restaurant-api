const handler404 = (req,res,next) => {
     const error = new Error(
        "The page/resource ypu are lokking for does not exist!"
     );
     error.status = 404;
     nmext(error);
};

export default handler404;