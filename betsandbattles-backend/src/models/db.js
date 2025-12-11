
const users=[]; let userId=1;
const wallets=[]; 
const matches=[]; let matchId=1;

module.exports={
 createUser({username,email,password}){
   if(users.find(u=>u.username===username||u.email===email))
     throw new Error("User exists");
   const u={id:userId++,username,email,password};
   users.push(u);
   wallets.push({userId:u.id,balance:0});
   return u;
 },
 findUserByUsername:(u)=>users.find(x=>x.username===u),
 getWallet:(id)=>wallets.find(w=>w.userId===id),
 updateBalance(id,amt){
   const w=this.getWallet(id);
   const nb=w.balance+amt;
   if(nb<0) throw new Error("Insufficient");
   w.balance=nb; return w;
 },
 createMatch({creatorId,amount}){
   const m={id:matchId++,creatorId,opponentId:null,amount,status:'open'};
   matches.push(m); return m;
 },
 listMatches:()=>matches,
 getMatch:(id)=>matches.find(m=>m.id===id),
 joinMatch(id,opp){
   const m=this.getMatch(id);
   if(!m||m.status!=='open') throw new Error("Cannot join");
   m.opponentId=opp; m.status='ongoing'; return m;
 },
 finishMatch(id,winner){
   const m=this.getMatch(id);
   m.status='completed'; m.winnerId=winner; return m;
 }
};
