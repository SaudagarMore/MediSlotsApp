import { useEffect, useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/doctors").then((res) => {
      setDoctors(res.data);
    });
  }, []);

  console.log(doctors);

  return (
    
    <div>
      <div>
              <h3 className="text-warning text-center bg-light">Available Doctors</h3>

      </div>
      <div className="row">
        {Array.isArray(doctors) &&
          doctors.map((doc) => (
            <div className="col-md-3" key={doc.id}>
              <div className="card p-3 shadow mb-3">
                <label htmlFor="" className="text-secondary"> Doctor Name: </label>
                <h5 className="text-primary">{doc.name}</h5>
            <label htmlFor="" className="text-secondary"> Doctor Specialization: </label>
                <p>{doc.specilization}</p>
            <label htmlFor="" className="text-secondary"> Doctor Fees: </label>
                <p>₹ {doc.fees}</p>
                <button
                  className="btn btn-outline-success fs-4.5" style={{fontStyle:"oblique",fontWeight:"bold"}}
                  onClick={() =>
                    navigate(`/book/${doc.id}`, {
                      state: { fees: doc.fees }
                    })
                  }>
                  Book
                </button>

              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
