import jwt from "jsonwebtoken"
const isAuth = async(req,res,next)=>{
  try{
    let token=req.cookies.token
    if(!token){
      req.userId = null; // set null instead of returning 400
      return next();    }
    let verifyToken= await jwt.verify(token,process.env.JWT_SECRET)
    console.log(verifyToken)
    req.userId=verifyToken.userId
    next()
  }

  catch(error){
 console.error("isAuth error:", error);
    req.userId = null; 
    next(); 
}

export default isAuth
