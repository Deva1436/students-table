import React,{useState, useEffect} from "react";
import * as XLSX from "xlsx";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading,setLoading] = useState(true);

  const[name,setName] = useState("");
  const[email,setEmail] = useState("");
  const[age,setAge] = useState("");
  const[editId,setEditId] = useState(null); 

  const addStudent = () => {

    if (!name || !email || !age) {
      alert("All Fields are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Enter valid email address");
      return;
    }

    if(editId) {
      const updatedStudents = students.map((s) =>
        s.id === editId ? {...s, name, email, age} : s
      );

      setStudents(updatedStudents);
      setEditId(null);
    } else {
      const newStudent = {
      id:Date.now(),
      name,
      email,
      age
    };

    setStudents([...students,newStudent]);
  }

    setName("");
    setEmail("");
    setAge("");
  };


  const deleteStudent = (id) => {

    const confirmDelete = window.confirm("Are you sure you want to delete this student?");
    
    if (confirmDelete) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  const editStudent = (student) => {
    setName(student.name);
    setEmail(student.email);
    setAge(student.age);
    setEditId(student.id);
  };

  const downloadExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(students);
    
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook,worksheet,"Students");

    XLSX.writeFile(workbook,"students.xlsx");
  };

  useEffect(() => {
    setTimeout(()=>{
      setLoading(false);
    },1500);
  },[]);

  if(loading) {
    return <h2>Loading students....</h2>;
  }
  

  return (
    <div className="container">
      <h2>students Table</h2>

      <input 
      placeholder="Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      />

      <input 
      placeholder="Emai"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      />

      <input 
      placeholder="Age"
      value={age}
      onChange={(e) => setAge(e.target.value)}
      />

      <button className="add-btn" onClick={addStudent}>Add Student</button>
      <button className="download-btn" onClick={downloadExcel}>Download Excel</button>
      
      <table border="1" style={{marginTop:"20px"}}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.filter(student => student).map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.age}</td>

              <td>
                <button className="edit-btn" onClick={()=> editStudent(s)}>Edit</button>
  
                <button className="delete-btn" onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      
    </div>
  );
}

export default App;