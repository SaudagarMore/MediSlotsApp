const express =require("express");
const router=express.Router();
const db=require("../db");

//Book apppointments post 
router.post("/book", (req, res) => {
  const { user_id, doctor_id, date, time_slot, payment_id, amount1} = req.body;
   
  db.query(
    "INSERT INTO appointments (user_id,doctor_id,appointment_date,time_slot,payment_id,payment_status,payment_amount) VALUES (?,?,?,?,?,?,?)",
    [user_id, doctor_id, date, time_slot, payment_id, "Paid", amount1],
    (err) => {
      if (err) return res.send(err);
      res.json({ message: "Appointment Booked" });
    }
  );
});

//get user appointmenents
router.get("/user/:id", (req, res) => {
  db.query(
"SELECT a.*, d.name AS doctor_name FROM appointments a JOIN doctors d ON a.doctor_id = d.id WHERE payment_status='Paid' and user_id=?",

    [req.params.id],
    (err, result) => {
      if (err) return res.send(err);
      res.json(result);
    }
  );
});

//Cancel
router.post("/cancel/:id",(req,res)=>{
  db.query(
    "update appointments set status='Canceled' ,payment_status='Refunded' where id=?",[req.params.id],
    (err)=>{
      if(err) return res.send(err);
      res.json({"Message":"Cancelled & Refunded Amount "});
    });
});

module.exports=router;