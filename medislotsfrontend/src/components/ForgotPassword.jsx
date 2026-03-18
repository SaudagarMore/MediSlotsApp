import { useState } from "react"
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function ForgorPassword() {

    const [email, setform] = useState("");
    const [message, setMessage] = useState("");
    const [alertType, setAlertType] = useState("");

    const navigate = useNavigate();

    const sendOTP = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/users/sendotp", { email });
            setMessage(res.data.message || "OTP Send On Email");
            setAlertType("success");
            localStorage.setItem("resetemail", email);
            setTimeout(() => {
                navigate("/reset");
            }, 2500); 
        } catch (error) {
            if (error.response && error.response.data.message) {
                setMessage(error.response.data.message);
            } else {
                setMessage("Email not registered");
            }
            setAlertType("danger");
        }
    };

    return (
        <>
            <div className="container mt-5">
                <div className="card p-4 shadow col-md-5 mx-auto">
                    <h4 className="text-center"> Forgot Password</h4>

                    {message && (
                        <div className={`alert alert-${alertType} text-center`}>
                            {message} </div>
                    )}
                    <form onSubmit={sendOTP}>

                        <input type="email" placeholder="Enter Email" autoComplete="off" required
                            className="form-control my-2" onChange={(e) => setform(e.target.value)} />

                        <div className="text-center">
                            <input type="submit" className="btn btn-primary w-50 mt-3" value={"Send OTP"} />
                        </div>
                    </form>
                    <div className="text-center mt-2" >
                        <Link to={"/Login"} style={{ float: "right" }}> Back To Login</Link>
                    </div>
                </div>
            </div>
        </>
    )
}