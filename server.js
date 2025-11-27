
const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/ifsc/:code', async (req,res)=>{
  try{
    const r= await axios.get(`https://ifsc.razorpay.com/${req.params.code}`);
    res.json(r.data);
  }catch(e){
    res.status(404).json({error:"Invalid IFSC"});
  }
});

app.get('/',(req,res)=>res.send("Backend running"));

app.listen(3000,()=>console.log("Server 3000"));
