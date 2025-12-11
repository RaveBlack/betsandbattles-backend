
const db=require('../models/db');
const jwt=require('jsonwebtoken');

function sign(u){
 return jwt.sign({id:u.id,username:u.username},process.env.JWT_SECRET||"dev",{expiresIn:"7d"});
}

module.exports={
 signup(req,res){
   try{
     const {username,email,password}=req.body;
     const u=db.createUser({username,email,password});
     res.json({user:u,token:sign(u)});
   }catch(e){res.status(400).json({error:e.message});}
 },
 login(req,res){
   const {username,password}=req.body;
   const u=db.findUserByUsername(username);
   if(!u||u.password!==password) return res.status(401).json({error:"Invalid"});
   res.json({user:u,token:sign(u)});
 }
};
