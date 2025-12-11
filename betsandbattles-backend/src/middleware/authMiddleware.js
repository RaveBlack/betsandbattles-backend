
const jwt=require('jsonwebtoken');
module.exports.authRequired=(req,res,next)=>{
 const h=req.headers.authorization;
 if(!h) return res.status(401).json({error:"Missing token"});
 const t=h.split(" ")[1];
 try{
   req.user=jwt.verify(t,process.env.JWT_SECRET||"dev");
   next();
 }catch(e){res.status(401).json({error:"Invalid token"});}
};
