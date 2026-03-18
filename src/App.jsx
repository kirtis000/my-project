import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import AddPatient from "./components/AddPatient";
import Patients from "./components/Patients";
import Navbar from "./components/Navbar";



function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
     <Route path="/" element={<Home />} />
      <Route path="/addpatient" element={<AddPatient/>} />
      <Route path="/patients" element={<Patients/>} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;
