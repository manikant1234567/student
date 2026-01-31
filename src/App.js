import React, { useState } from 'react';
import StudentForm from './components/StudentForm';
import PredictionResult from './components/PredictionResult';

function App() {
  const [prediction, setPrediction] = useState(null);

  const handlePrediction = (studentData) => {
    // Simple prediction algorithm based on weighted factors
    const {
      studyHours,
      previousGrades,
      attendance,
      parentSupport,
      extracurricular
    } = studentData;

    // Calculate weighted score (0-100)
    const score = (
      (studyHours * 0.3) +
      (previousGrades * 0.25) +
      (attendance * 0.2) +
      (parentSupport * 0.15) +
      (extracurricular * 0.1)
    );

    let performance;
    let color;
    
    if (score >= 75) {
      performance = 'High';
      color = 'result-high';
    } else if (score >= 50) {
      performance = 'Medium';
      color = 'result-medium';
    } else {
      performance = 'Low';
      color = 'result-low';
    }

    setPrediction({
      score: Math.round(score),
      performance,
      color,
      studentData
    });
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Student Performance Prediction System</h1>
        <p>Predict student academic performance based on various factors</p>
      </div>
      
      <StudentForm onPredict={handlePrediction} />
      
      {prediction && <PredictionResult prediction={prediction} />}
    </div>
  );
}

export default App;