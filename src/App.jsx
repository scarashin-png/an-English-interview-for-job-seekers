import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { History as HistoryIcon } from 'lucide-react';
import Home from './pages/Home';
import Record from './pages/Record';
import Analysis from './pages/Analysis';
import History from './pages/History';
import Billing from './pages/Billing';
import Stitchy from './components/Stitchy';
import './App.css';

const Navbar = () => {
  const navigate = useNavigate();
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    // 간단한 상태 체크 (실제로는 Context나 전역 상태 관리 권장)
    const checkPremium = () => {
      const status = localStorage.getItem('isPremium');
      setIsPremium(status === 'true');
    };
    checkPremium();

    // localStorage 변경 감지를 위한 이벤트 리스너
    window.addEventListener('storage', checkPremium);
    // 커스텀 이벤트 리스너 추가 (Billing 페이지에서 바로 반영되도록)
    window.addEventListener('premium-update', checkPremium);

    return () => {
      window.removeEventListener('storage', checkPremium);
      window.removeEventListener('premium-update', checkPremium);
    };
  }, []);

  return (
    <nav className="global-navbar">
      <div className="logo" onClick={() => navigate('/')}>
        <div className="logo-icon">V</div>
        <span>Global Interview Pass</span>
      </div>
      <div className="nav-actions">
        <button className="btn-nav-icon" onClick={() => navigate('/history')} title="히스토리">
          <HistoryIcon size={24} />
          <span className="nav-text-label">기록</span>
        </button>
        {isPremium ? (
          <div className="badge-pro">✨ PRO MEMBER</div>
        ) : (
          <button className="btn-nav-premium" onClick={() => navigate('/billing')}>
            PREMIUM
          </button>
        )}
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/record/:level" element={<Record />} />
          <Route path="/analysis/:id" element={<Analysis />} />
          <Route path="/history" element={<History />} />
          <Route path="/billing" element={<Billing />} />
        </Routes>

        <footer className="global-footer">
          <p>오늘도 성장하는 최고의 1인 기업 대표님을 응원합니다!</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
