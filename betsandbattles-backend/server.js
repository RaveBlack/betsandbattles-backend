
require('dotenv').config();
const express=require('express');
const cors=require('cors');
const morgan=require('morgan');

const authRoutes=require('./src/routes/authRoutes');
const walletRoutes=require('./src/routes/walletRoutes');
const matchRoutes=require('./src/routes/matchRoutes');

const app=express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/',(req,res)=>res.json({ok:true,backend:'BetsandBattles'}));

app.use('/api/auth',authRoutes);
app.use('/api/wallet',walletRoutes);
app.use('/api/matches',matchRoutes);

const PORT=process.env.PORT||4000;
app.listen(PORT,()=>console.log("Backend running",PORT));
