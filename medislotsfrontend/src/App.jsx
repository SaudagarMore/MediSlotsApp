import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import ForgorPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import Doctors from "./components/doctors";
import Navbar from "./pages/Navbar";
import Dashboard from "./components/Dashboard";
import { useState } from "react";
import BookAppointment from "./components/Book";
function App() {
  const [user, setUser] = useState(null);

  return (
    
      <BrowserRouter>
      
        <Navbar user={user} setUser={setUser} />

        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<Dashboard user={user} />} />
            <Route path="/Login" element={<Login setUser={setUser}/>}>      </Route>
            <Route path="/Register" element={<Register/>}>      </Route>
            <Route path="/forgot" element={<ForgorPassword/>}></Route>
            <Route path="/reset" element={<ResetPassword/>}></Route>
            <Route path="/doctors" element={<Doctors/>}></Route>
            <Route path="/book/:id" element={<BookAppointment user={user}></BookAppointment>}></Route>
          </Routes>
        </div>
      </BrowserRouter>
  );
}
export default App
