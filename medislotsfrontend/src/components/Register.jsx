import { useState } from "react"
import api from "../api";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Register() {
    const [userdata, setform] = useState({});
    const navigate = useNavigate();
    const registeruser = async (e) => {
        e.preventDefault();
        await api.post("/users/register", userdata);
        alert("User Registered Succesfully");
        navigate("/Login");
    };
    return (
        <>
            <div className="card p-4 shadow col-md-5 mx-auto">
                <h3 className="text-center text-warning">Create New Account </h3>
                <form onSubmit={registeruser}>
                    <input type="text" placeholder="Enter UserName" autoComplete="off" required maxLength={50}
                        className="form-control my-2" onChange={(e) => setform({ ...userdata, name1: e.target.value })} />
                    <input type="email" placeholder="Enter Email" autoComplete="off" required maxLength={50}
                        className="form-control my-2" onChange={(e) => setform({ ...userdata, email: e.target.value })} />
                    <input type="tel" placeholder="Enter contact" autoComplete="off" required maxLength={10}
                        className="form-control my-2" onChange={(e) => setform({ ...userdata, phone: e.target.value })} />
                    <input type="password" placeholder="Enter passowrd" autoComplete="off" maxLength={10} required
                        className="form-control my-2 " onChange={(e) => setform({ ...userdata, password: e.target.value })} />
                    <button className="btn btn-success w-50" type="submit"> Register</button>
                    <button className="btn btn-danger w-50" type="reset"> clear</button>
                </form>
                <div className="text-end mt-2">
                    <Link to="/Login" className="text-decoration-none">
                        Login If Register
                    </Link>
                </div>
            </div>
        </>
    )
}