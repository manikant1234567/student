# Student Performance Prediction System

A simple React web application that predicts student academic performance based on various factors.

## Features

- Input student information including study hours, grades, attendance, and more
- Simple prediction algorithm based on weighted factors
- Visual results with performance levels (High/Medium/Low)
- Responsive design with modern UI
- Personalized recommendations based on prediction

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository (after initializing git):
```bash
git clone <repository-url>
cd student-performance-prediction
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## How It Works

The prediction algorithm considers the following factors with different weights:

- **Study Hours** (30%): Weekly study hours (0-40)
- **Previous Grades** (25%): Average of previous grades (0-100)
- **Attendance** (20%): Attendance percentage (0-100)
- **Parent Support** (15%): Level of parent support (1-10 scale)
- **Extracurricular Activities** (10%): Hours spent on activities (0-20)

## Performance Levels

- **High Performance**: Score ≥ 75
- **Medium Performance**: Score 50-74
- **Low Performance**: Score < 50

## Project Structure

```
src/
  components/
    StudentForm.js      # Form for student data input
    PredictionResult.js # Display prediction results
  App.js               # Main application component
  index.js             # Application entry point
  index.css            # Global styles
public/
  index.html           # HTML template
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Future Enhancements

- Machine learning integration for more accurate predictions
- Historical data tracking
- Multiple prediction models
- Data visualization charts
- Export functionality for results