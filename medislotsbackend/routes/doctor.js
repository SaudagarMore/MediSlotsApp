const express =require("express");
const router=express.Router();
const db=require("../db");

//fetch Doctors
router.get("/",(req,res)=>{
    db.query("select * from doctors",(err,result)=>{  
        if(err) return res.send(err);
        res.json(result);
        });
});

//doctors add
router.post("/adddoctor",(req,resp)=>{
    const {name,specilization,fees}=req.body;
    db.query("insert into doctors (name,specilization,fees) values(?,?,?)",[name,specilization,fees],
    (err)=>{
        if(err) return resp.send(err); else resp.json({message:"Doctors Data Saved"});
    });
});
module.exports=router;