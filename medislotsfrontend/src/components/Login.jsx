import { useState } from "react"
import api from "../api";
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, Link } from "react-router-dom";

export default function Login({ setUser }) {
    const [form, setform] = useState({});//userid ,password
    const navigate = useNavigate();
    const login = async (e) => {
        e.preventDefault();
        const res = await api.post("/users/login", form);
        if (res.data.user) {
            setUser(res.data.user);
            alert("Login Success");
            navigate("/");
        }
        else {
            alert("Login Failed Invalid Credentials");
        }
    }
    return (
        <>
            <div className="card p-4 shadow col-md-5 mx-auto">
                <h3 className="text-center text-success"> Login </h3>
                <form onSubmit={login}>
                    <input type="email" className="form-control my-2" autoComplete="off" placeholder="Enter Login Email" maxLength={50} required
                        onChange={(e) => setform({ ...form, email: e.target.value })} />

                    <input type="password" className="form-control my-2" autoComplete="off" placeholder="Enter Login Password" maxLength={10} required
                        onChange={(e) => setform({ ...form, password: e.target.value })} />

                    <button className="btn btn-primary w-100 text-center mt-4"> Login</button>

                    <div className="text-end mt-2">
                        <Link to="/Register" className="text-decoration-none" style={{ float: "left" }}>
                            New User
                        </Link>

                        <Link to="/forgot" className="text-decoration-none">
                            Forgot Password
                        </Link>
                    </div>
                </form>
            </div>
        </>
    )
}