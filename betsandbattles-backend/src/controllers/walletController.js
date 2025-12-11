
const db=require('../models/db');

module.exports={
 me(req,res){
   const w=db.getWallet(req.user.id);
   res.json({balance:w.balance});
 },
 deposit(req,res){
   try{
     const amt=Number(req.body.amount);
     const w=db.updateBalance(req.user.id,amt);
     res.json({balance:w.balance});
   }catch(e){res.status(400).json({error:e.message});}
 },
 withdraw(req,res){
   try{
     const amt=Number(req.body.amount);
     const w=db.updateBalance(req.user.id,-amt);
     res.json({balance:w.balance});
   }catch(e){res.status(400).json({error:e.message});}
 }
};
