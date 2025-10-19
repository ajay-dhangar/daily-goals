import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GoalsProvider } from './context/GoalsContext';
import { DailyGoalsDashboard } from './pages/DailyGoalsDashboard';
import { AddGoal } from './pages/AddGoal';
import { Analytics } from './pages/Analytics';
import { Leaderboard } from './pages/Leaderboard';
import { Motivation } from './pages/Motivation';

function App() {
  return (
    <GoalsProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/daily-goals" replace />} />
          <Route path="/daily-goals" element={<DailyGoalsDashboard />} />
          <Route path="/daily-goals/add" element={<AddGoal />} />
          <Route path="/daily-goals/analytics" element={<Analytics />} />
          <Route path="/daily-goals/leaderboard" element={<Leaderboard />} />
          <Route path="/daily-goals/motivation" element={<Motivation />} />
        </Routes>
      </Router>
    </GoalsProvider>
  );
}

export default App;
