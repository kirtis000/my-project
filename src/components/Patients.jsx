function Patients() {

  const patients = [
    { id: 1, name: "Rahul Sharma", age: 25, disease: "Fever" },
    { id: 2, name: "Priya Patel", age: 30, disease: "Diabetes" },
    { id: 3, name: "Amit Kumar", age: 40, disease: "Heart Problem" }
  ];

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">Patients List</h1>

      <table className="w-full border border-gray-300">

        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">Name</th>
            <th className="p-3">Age</th>
            <th className="p-3">Disease</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id} className="text-center border-t">

              <td className="p-2">{patient.id}</td>
              <td className="p-2">{patient.name}</td>
              <td className="p-2">{patient.age}</td>
              <td className="p-2">{patient.disease}</td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default Patients;
   