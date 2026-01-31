import React from 'react';

const PredictionResult = ({ prediction }) => {
  const { score, performance, color, studentData } = prediction;

  return (
    <div className="result-container">
      <h2>Prediction Results</h2>
      <div style={{ marginBottom: '1rem' }}>
        <h3>Student: {studentData.studentName}</h3>
      </div>
      
      <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>
        <span className={color}>
          Performance Level: {performance}
        </span>
      </div>
      
      <div style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
        Predicted Score: <strong>{score}/100</strong>
      </div>

      <div style={{ textAlign: 'left', maxWidth: '600px', margin: '0 auto' }}>
        <h4>Factors Considered:</h4>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>📚 Study Hours: {studentData.studyHours} hours/week</li>
          <li>📊 Previous Grades: {studentData.previousGrades}%</li>
          <li>📅 Attendance: {studentData.attendance}%</li>
          <li>👨‍👩‍👧‍👦 Parent Support: {studentData.parentSupport}/100</li>
          <li>🎯 Extracurricular: {studentData.extracurricular} hours/week</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
        <h4>Recommendations:</h4>
        <p>
          {performance === 'High' && 
            "Excellent! Keep up the great work. Consider mentoring other students."}
          {performance === 'Medium' && 
            "Good progress! Focus on increasing study hours and maintaining consistent attendance."}
          {performance === 'Low' && 
            "There's room for improvement. Consider increasing study time, improving attendance, and seeking additional support."}
        </p>
      </div>
    </div>
  );
};

export default PredictionResult;