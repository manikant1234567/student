import React, { useState } from 'react';

const StudentForm = ({ onPredict }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    studyHours: 0,
    previousGrades: 0,
    attendance: 0,
    parentSupport: 0,
    extracurricular: 0
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'studentName' ? value : Number(value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onPredict(formData);
  };

  return (
    <div className="form-container">
      <h2>Student Information</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name:</label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="studyHours">Weekly Study Hours (0-40):</label>
          <input
            type="number"
            id="studyHours"
            name="studyHours"
            min="0"
            max="40"
            value={formData.studyHours}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="previousGrades">Previous Grades Average (0-100):</label>
          <input
            type="number"
            id="previousGrades"
            name="previousGrades"
            min="0"
            max="100"
            value={formData.previousGrades}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="attendance">Attendance Percentage (0-100):</label>
          <input
            type="number"
            id="attendance"
            name="attendance"
            min="0"
            max="100"
            value={formData.attendance}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="parentSupport">Parent Support Level (1-10):</label>
          <select
            id="parentSupport"
            name="parentSupport"
            value={formData.parentSupport}
            onChange={handleChange}
            required
          >
            <option value={0}>Select Level</option>
            {[...Array(10)].map((_, i) => (
              <option key={i + 1} value={(i + 1) * 10}>
                {i + 1} - {i === 0 ? 'Very Low' : i === 4 ? 'Medium' : i === 9 ? 'Very High' : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="extracurricular">Extracurricular Activities (0-20 hours/week):</label>
          <input
            type="number"
            id="extracurricular"
            name="extracurricular"
            min="0"
            max="20"
            value={formData.extracurricular}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn">
          Predict Performance
        </button>
      </form>
    </div>
  );
};

export default StudentForm;