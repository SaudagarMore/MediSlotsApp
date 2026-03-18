import { useState } from "react"
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();
  const email = localStorage.getItem("resetemail") || "";
  const [form, setForm] = useState({
    email: email,
    OTP: "",
    newpass: ""
  });

  const [message, setMessage] = useState("");
  const [alertType, setAlertType] = useState("");
  const resetpassword = async (e) => {
    e.preventDefault();
  
    try {
      const res = await api.post("/users/resetpassword", form);
      setMessage(res.data.message || "Password Updated Successfully");
      setAlertType("success");
      localStorage.removeItem("resetemail");
      setTimeout(() => {
        navigate("/Login");
      }, 2500);
    } catch (error) {
      if (error.response && error.response.data.message) {
        setMessage(error.response.data.message);
      } else {
        setMessage("OTP Not Verified");
      }
      setAlertType("danger");
    }
  };

  return (
    <>
      <div className="container mt-5">
        <div className="card p-4 shadow col-md-5 mx-auto">
          <h4 className="text-center text-success"> Reset Password</h4>
          {message && (
            <div className={`alert alert-${alertType}`}>
              {message}
            </div>
          )}
          <form onSubmit={resetpassword}>
            <input className="form-control my-2" value={form.email} readOnly />
            <input className="form-control my-2" placeholder="Enter OTP"
              required onChange={(e) => setForm({ ...form, OTP: e.target.value })} />
            <input type="password" className="form-control my-2"
              placeholder="New Password" required onChange={(e) =>
                setForm({ ...form, newpass: e.target.value })} />
            <button type="submit" className="btn btn-primary w-100">  Reset Password
            </button>
          </form>
        </div>
      </div>
    </>
  )
}
