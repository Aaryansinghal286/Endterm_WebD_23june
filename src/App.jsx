import { useState } from 'react'

function App() {
  const [marks, setMarks] = useState({
    electronics: '',
    computerScience: '',
    mechanical: '',
    dataStructure: ''
  })

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setMarks({ ...marks, [e.target.name]: e.target.value });
  };
  
  const calculateGrade = () => {
    const values = Object.values(marks).map(Number);

    if (values.some(isNaN)) {
      alert("Please enter all marks correctly!");
      return;
    }

    const total = values.reduce((a, b) => a + b, 0);
    const percentage = total / values.length;

    let grade = "";
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 75) grade = "A";
    else if (percentage >= 60) grade = "B";
    else if (percentage >= 50) grade = "C";
    else grade = "F";

    setResult({ total, percentage: percentage.toFixed(2), grade });
  };

  return (
    <div className="container">
      <h2>🎓 Student Grade Calculator</h2>

      {Object.keys(marks).map((subject, index) => (
        <input
          key={index}
          type="number"
          name={subject}
          placeholder={`Enter marks for Subject ${index + 1}`}
          value={marks[subject]}
          onChange={handleChange}
        />
      ))}

      <button onClick={calculateGrade}>Calculate</button>

      {result && (
        <div className="result">
          <p>Total Marks: {result.total}</p>
          <p>Percentage: {result.percentage}%</p>
          <p>Grade: {result.grade}</p>
        </div>
      )}
    </div>
  );
}


export default App
