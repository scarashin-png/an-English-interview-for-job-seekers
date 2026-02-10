import React from 'react';
import { useNavigate } from 'react-router-dom';
import Stitchy from '../components/Stitchy';
import { Award, Users, Lock, ChevronRight } from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();
    const [isUnlocked, setIsUnlocked] = React.useState(false);

    React.useEffect(() => {
        const checkPremium = () => {
            const status = localStorage.getItem('isPremium');
            setIsUnlocked(status === 'true');
        };
        checkPremium();
        window.addEventListener('premium-update', checkPremium); // 결제 후 즉시 반영
        return () => window.removeEventListener('premium-update', checkPremium);
    }, []);

    const levels = [
        { id: 1, title: 'Step 1: One-Minute Intro', desc: '첫인상을 결정짓는 1분 자기소개', isFree: true },
        { id: 2, title: 'Step 2: Strength & Weakness', desc: '역량과 성격을 전략적으로 어필하기', isFree: false },
        { id: 3, title: 'Step 3: Why This Company?', desc: '진정성 있는 지원동기와 열정 보여주기', isFree: false },
        { id: 4, title: 'Step 4: Problem Solving', desc: '과거 경험을 통한 문제 해결 능력 증명', isFree: false },
        { id: 5, title: 'Step 5: Final Question', desc: '면접관의 마음을 훔치는 마지막 한마디', isFree: false },
    ];

    return (
        <div className="page-home fade-in">
            <section className="welcome-hero">
                <Stitchy
                    emotion="happy"
                    message="취준생 여러분, 꿈의 기업에 합격할 준비 되셨나요? 면접 마스터를 향한 5단계 여정을 시작해봐요!"
                    size="lg"
                />
                <h1 className="title-gradient">Global Interview Roadmap</h1>

                <div className="roadmap-container">
                    {levels.map((lvl) => {
                        const isOpen = lvl.isFree || isUnlocked;
                        return (
                            <div
                                key={lvl.id}
                                className={`roadmap-card glass ${!isOpen ? 'locked' : ''}`}
                                onClick={() => isOpen ? navigate(`/record/${lvl.id}`) : navigate('/billing')}
                            >
                                <div className="lvl-badge">{lvl.id}</div>
                                <div className="lvl-info">
                                    <h3>{lvl.title}</h3>
                                    <p>{lvl.desc}</p>
                                </div>
                                {!isOpen ? (
                                    <div className="lock-icon-wrapper">
                                        <Lock size={18} />
                                        <span>PRO</span>
                                    </div>
                                ) : (
                                    <ChevronRight className="go-icon" />
                                )}
                            </div>
                        );
                    })}
                </div>
            </section>

            <section className="stats-grid">
                <div className="stat-card glass" onClick={() => navigate('/history')} style={{ cursor: 'pointer' }}>
                    <Award className="icon-gold" />
                    <h3>Average Score</h3>
                    <p className="stat-value">84</p>
                </div>
                <div className="stat-card glass">
                    <Users className="icon-blue" />
                    <h3>Community Ranking</h3>
                    <p className="stat-value">Top 12%</p>
                </div>
            </section>

            <div className="home-footer-action" style={{ textAlign: 'center', marginTop: '2rem', marginBottom: '4rem' }}>
                <button className="btn-sub" onClick={() => navigate('/history')}>
                    내 성장 기록 전체 보기
                </button>
            </div>
        </div>
    );
};

export default Home;
