const express =require("express");
const router=express.Router();
const db=require("../db");
const nodemailer=require("nodemailer");
require("dotenv").config();
const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS,
    },
});

//insert user api
router.post("/register",(req,resp)=>{
    const{name1,email,phone,password}=req.body;
db.query("insert into users (name,email,phone,password) values(?,?,?,?)",[name1,email,phone,password],
    (err)=>{
        if(err) return resp.send(err); else resp.json({message:"Registration Succesfully...."});
    }
);
});

//login User
router.post("/login",(req,resp)=>{
const {email,password}=req.body;
db.query(
  "select * from users where email=? and password=?",
    [email,password],
    (err,result)=>{
        if(err) return resp.send(err);
        if(result.length===0)
       return resp.json({message:"Invalid Credentails"});      
       resp.json({message:"Login Succesfully",user:result[0]});
    });
});

//fetch user
router.get("/getUser",(req,resp)=>{
    db.query(
        "select * from users",
        (err,result)=>{
            if(err) return resp.send(err);
            resp.send(result);
        }
    )
})

router.post("/sendotp", (req, res) => {
  const { email } = req.body;
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Database Error" });
    }
    if (result.length === 0) {
      return res.status(404).json({ message: "Email not registered in database" });
    }
    const otp = Math.floor(100000 + Math.random() * 900000);
    db.query("UPDATE users SET otp=? WHERE email=?", [otp, email], (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to save OTP" });
      }
      transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Reset Password OTP",
        text: `Your OTP is ${otp}`,
      }, (error) => {
        if (error) {
          return res.status(500).json({ message: "Failed to send OTP email" });
        }
        res.json({ message: "OTP Sent Successfully" });
      });
    });
  });
});

// verify OTP + change password
router.post("/resetpassword",(req,resp)=>{
    const {email,OTP,newpass}=req.body;
    db.query(
        "update users set password=?,otp=NULL where email=? AND otp=?",[newpass,email,OTP],
        (err,result)=>{
            if(err) resp.send(err)
            resp.json({message:"OTP Verified",result});
        }
    )
})
module.exports=router;