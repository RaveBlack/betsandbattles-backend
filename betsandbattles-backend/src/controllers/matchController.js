
const db=require('../models/db');

module.exports={
 list(req,res){
   res.json(db.listMatches());
 },
 create(req,res){
   try{
     const amt=Number(req.body.amount);
     db.updateBalance(req.user.id,-amt);
     const m=db.createMatch({creatorId:req.user.id,amount:amt});
     res.json(m);
   }catch(e){res.status(400).json({error:e.message});}
 },
 join(req,res){
   try{
     const id=Number(req.params.id);
     const m=db.getMatch(id);
     db.updateBalance(req.user.id,-m.amount);
     res.json(db.joinMatch(id,req.user.id));
   }catch(e){res.status(400).json({error:e.message});}
 },
 finish(req,res){
   try{
     const id=Number(req.params.id);
     const win=Number(req.body.winnerId);
     const m=db.getMatch(id);
     const pool=m.amount*2;
     const payout=pool-1;
     db.finishMatch(id,win);
     db.updateBalance(win,payout);
     res.json({winner:win,payout});
   }catch(e){res.status(400).json({error:e.message});}
 }
};
