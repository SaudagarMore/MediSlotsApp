import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import api from "../api";

export default function BookAppointment({ user }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const doctorFees = location.state?.fees;
    const [form, setForm] = useState({
        fees: doctorFees || ""
    });

    const payNow = async (e) => {
        e.preventDefault(); 
        const order = await api.post("/payments/createpaymentorder", {
            amount: form.fees,
        });

    const options = {
      key: "rzp_test_SQaoW9W5hthSU6",
      amount: order.data.amount,
      currency: "INR",
      order_id: order.data.id,
      handler: async function (response) {
        await api.post("/payments/verify", response);
        await api.post("/appoinements/book", {
          user_id: user.id,
          doctor_id: id,
          date: form.date,
          time_slot: form.time_slot,
          payment_id: response.razorpay_payment_id,
          amount1: form.fees
        });
        alert("Appointment Booked Successfully");
        navigate("/");
      },
    };
    const rzp = new window.Razorpay(options);
    rzp.open();
  };

    return (
        <>
            <div className="container mt-2">

                <div className="card p-4 shadow col-md-6 mx-auto">
                    <button className="btn btn-link w-25 fs-5" onClick={() => navigate("/doctors")} style={{ float: "left" }}> Back </button>
                    <h4 className="text-center text-primary" > Book Appointmnets</h4>

                    <form onSubmit={payNow}>
                        <input type="date" required min={new Date().toISOString().split("T")[0]} className="form-control my-2"
                            value={form.date || ""} onChange={(e) => setForm({ ...form, date: e.target.value })} />

                        <select required className="form-control my-2 " value={form.time_slot || ""} onChange={(e) => setForm({ ...form, time_slot: e.target.value })}>
                            <option value="" disabled className="text-center">Select Your Time Slot</option>
                            <option value="10: 00 AM">10: 00 AM</option>
                            <option value="12: 00 PM">12: 00 PM</option>
                            <option value="2: 00 PM">2: 00 PM</option>
                            <option value="4: 00 PM">4: 00 PM</option>
                        </select>
                        <input className="form-control my-2" value={form.fees} onChange={(e) => setForm({ ...form, fees: e.target.value })} readOnly />
                        <button className="btn btn-primary w-100" type="submit">Pay & Book Slot</button>
                    </form>
                </div>
            </div>
        </>
    )
}