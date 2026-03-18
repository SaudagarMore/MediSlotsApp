import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

export default function Dashboard({ user }) {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const res = await api.get(`/appoinements/user/${user.id}`);
      setAppointments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const cancelAppointment = async (id) => {
    try {
      await api.post(`/appoinements/cancel/${id}`);
      fetchAppointments();
    } catch (err) {
      console.log(err);
    }
  };


  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchAppointments();
    }

  }, [user]);

  const total = appointments.length;
  const upcoming = appointments.filter((a) => a.status === "Booked").length;
  const completed = appointments.filter((a) => a.status === "Completed").length;

  return (
    <div className="container mt-4 w-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Dashboard</h2>
        {user && (
          <Link to="/doctors" className="btn btn-primary">
            + Book Appointment
          </Link>
        )}
      </div>

      {!user && (
        <div className="card shadow-sm p-4 text-center">
          <h4>Welcome to Doctor Appointment System</h4>
          <p>Please login to view and book appointments.</p>
          <Link to="/login" className="btn btn-success">
            Login Now
          </Link>
        </div>
      )}

      {user && (
        <>
          <div className="row g-4 mb-4 w-100">
            <div className="col-md-4">
              <div className="card shadow-sm p-3 text-center">
                <h6>Total Appointments</h6>
                <h3 className="text-primary">{total}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm p-3 text-center">
                <h6>Booked</h6>
                <h3 className="text-warning">{upcoming}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm p-3 text-center">
                <h6>Completed</h6>
                <h3 className="text-success">{completed}</h3>
              </div>
            </div>
          </div>

          <div className="card shadow-sm w-100">
            <div className="card-body">
              <h5 className="mb-3 text-center text-warning"> My Appointments</h5>
              {appointments.length === 0 ? (
                <p>No appointments booked yet.</p>) : (
                <table className="table table-bordered table-hover" style={{ overflow: "scroll", height: "100px", width: "100%" }}>
                  <thead className="table-light">
                    <tr>
                      <th>Doctor</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Payment</th>
                      <th>Amount</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {appointments.map((app) => (
                      <tr key={app.id}>
                        <td>{app.doctor_name}</td>
                        <td>{new Date(app.appointment_date).toLocaleDateString("en-IN")} <br />
                          <small className="text-muted">
                            {app.time_slot}
                          </small>
                        </td>
                        <td> <span className={`badge ${app.status === "Booked" ? "bg-warning text-dark" : "bg-success"}`}> {app.status}   </span> </td>
                        <td> <span className={`badge ${app.payment_status === "Paid" ? "bg-success" : "bg-danger"}`} >  {app.payment_status} </span> </td>
                        <td>   <td>{app.payment_amount}</td>   </td>
                        <td>  {app.status === "Booked" && (<button className="btn btn-sm btn-danger" onClick={() => cancelAppointment(app.id)} >
                          Cancel </button>)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}