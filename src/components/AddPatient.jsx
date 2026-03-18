import React, { useState } from "react";



export default function AddPatients() {
  const [patient, setPatient] = useState({
    name: "",
    age: "",
    bloodGroup: "",
    gender: "",
    contact: "",
    address: "",
    disease: "",
    doctor: "",
    visitDate: "",
    notes: "",
  });

 const handleChange = (e) => {
  const { name, value } = e.target;
  setPatient((prev) => ({
    ...prev,
    [name]: value,
  }));
};

    const handleSubmit = (e) => {
    e.preventDefault();
    console.log(patient);
    alert("Patient details saved!");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-xl w-full max-w-3xl p-6">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Patient Medical Details
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

          <input
            type="text"
            name="name"
            placeholder="Patient Name"
            value={patient.name}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={patient.age}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <select
            name="bloodGroup"
            value={patient.bloodGroup}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="">Blood Group</option>
            <option>A+</option>
            <option>A-</option>
            <option>B+</option>
            <option>B-</option>
            <option>O+</option>
            <option>O-</option>
            <option>AB+</option>
            <option>AB-</option>
          </select>

          <select
            name="gender"
            value={patient.gender}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="">Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            name="contact"
            placeholder="Contact Number"
            value={patient.contact}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            type="text"
            name="doctor"
            placeholder="Doctor Name"
            value={patient.doctor}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            type="date"
            name="visitDate"
            value={patient.visitDate}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            type="text"
            name="disease"
            placeholder="Disease / Diagnosis"
            value={patient.disease}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <textarea
            name="address"
            placeholder="Address"
            value={patient.address}
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
          />

          <textarea
            name="notes"
            placeholder="Additional Notes"
            value={patient.notes}
            onChange={handleChange}
            className="border p-2 rounded col-span-2"
          />

          <button
            type="submit"
            className="col-span-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
          >
            Save Patient Details
          </button>

        </form>
      </div>
    </div>
  );
}