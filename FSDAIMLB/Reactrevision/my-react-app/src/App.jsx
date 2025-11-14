function App() {
  const student = {
    id: "2023b1531025",
    name: "Abhinav Singh",
    branch: "Computer Science AIML",
    college: "ABES EC",
  };

  return (
    <div style={{ 
      fontFamily: "Arial", 
      color:"black",
      padding: "40px", 
      backgroundColor: "#17a14eff",
      borderRadius: "20px",
      width: "800px",
      height:"500px",
  
    }}>
      <h2 style={{ textAlign: "center" }}>Student Details</h2>
      <div><strong>ID:</strong> {student.id}</div>
      <div><strong>Name:</strong> {student.name}</div>
      <div><strong>Branch:</strong> {student.branch}</div>
      <div><strong>College:</strong> {student.college}</div>
    </div>
  );
}

export default App;

