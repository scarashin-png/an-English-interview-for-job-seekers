import React from 'react';
import { useNavigate } from 'react-router-dom';
import Stitchy from '../components/Stitchy';
import { Calendar, Award, ChevronRight, ArrowLeft } from 'lucide-react';

const History = () => {
    const navigate = useNavigate();

    // Mock Data에 반응형 요소 추가
    const mockHistory = [
        { id: 1, date: '2026.02.09', title: 'Global Launch Pitch', score: 94, keywords: ['Scalability', 'Innovation'], duration: '1m 02s' },
        { id: 2, date: '2026.02.08', title: 'Seed Round Intro', score: 82, keywords: ['Team', 'Market Fit'], duration: '0m 58s' },
        { id: 3, date: '2026.02.05', title: 'Product Demo', score: 75, keywords: ['Experience', 'Growth'], duration: '1m 15s' },
        { id: 4, date: '2026.02.01', title: 'Initial Draft', score: 60, keywords: ['Concept', 'Idea'], duration: '0m 45s' },
    ];

    const getStitchyEmotion = (score) => {
        if (score >= 90) return 'excited';
        if (score >= 80) return 'happy';
        if (score >= 70) return 'think';
        return 'sad';
    };

    const totalPractice = mockHistory.length;
    const avgScore = Math.round(mockHistory.reduce((acc, curr) => acc + curr.score, 0) / totalPractice);

    return (
        <div className="page-history fade-in">
            <header className="history-header">
                <button className="btn-back" onClick={() => navigate('/')}>
                    <ArrowLeft size={24} />
                </button>
                <div className="header-stitchy-wrapper">
                    <Stitchy
                        emotion={avgScore > 80 ? 'love' : 'happy'}
                        message={`총 ${totalPractice}번의 도전! 평균점수는 ${avgScore}점이에요. 계속 성장하고 계시네요!`}
                        size="sm"
                    />
                </div>
            </header>

            <h2 className="title-gradient">My Growth Journey</h2>

            {/* 요약 카드 섹션 */}
            <div className="glass history-summary-cards">
                <div className="h-summary-card">
                    <div className="h-icon" style={{ color: '#3b82f6' }}>🎯</div>
                    <div className="h-text">
                        <h4>Total Practices</h4>
                        <span>{totalPractice}</span>
                    </div>
                </div>
                <div className="h-summary-card">
                    <div className="h-icon" style={{ color: '#10b981' }}>📈</div>
                    <div className="h-text">
                        <h4>Avg. Score</h4>
                        <span>{avgScore}</span>
                    </div>
                </div>
                <div className="h-summary-card">
                    <div className="h-icon" style={{ color: '#f59e0b' }}>🔥</div>
                    <div className="h-text">
                        <h4>Last Activity</h4>
                        <span>{mockHistory[0].date.split('.').slice(1).join('/')}</span>
                    </div>
                </div>
            </div>

            {/* 타임라인 리스트 */}
            <div className="history-timeline">
                {mockHistory.map((item, index) => (
                    <div key={item.id} className="history-timeline-item" onClick={() => navigate(`/analysis/${item.id}`)}>
                        <div className="timeline-marker">
                            <div className="marker-circle" style={{
                                background: item.score >= 90 ? '#f59e0b' : item.score >= 80 ? '#10b981' : '#3b82f6',
                                boxShadow: `0 0 15px ${item.score >= 90 ? 'rgba(245, 158, 11, 0.5)' : 'rgba(16, 185, 129, 0.3)'}`
                            }}></div>
                            {index !== mockHistory.length - 1 && <div className="timeline-line"></div>}
                        </div>

                        <div className="history-card-enhanced glass">
                            <div className="card-header-row">
                                <div className="item-date">
                                    <Calendar size={14} style={{ marginRight: '6px', opacity: 0.7 }} />
                                    <span>{item.date}</span>
                                    <span style={{ margin: '0 8px', opacity: 0.3 }}>|</span>
                                    <span>{item.duration}</span>
                                </div>
                                <div className="score-badge-sm">
                                    <Award size={16} color={item.score >= 90 ? '#f59e0b' : '#fff'} />
                                    <span style={{ fontWeight: 800, marginLeft: '4px', color: item.score >= 90 ? '#f59e0b' : 'inherit' }}>{item.score}</span>
                                </div>
                            </div>

                            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>{item.title}</h3>

                            <div className="item-tags">
                                {item.keywords.map(kw => (
                                    <span key={kw} className="mini-tag" style={{ background: 'rgba(255,255,255,0.05)', padding: '4px 10px', borderRadius: '12px' }}>
                                        #{kw}
                                    </span>
                                ))}
                            </div>

                            {/* 미니 스티치 반응 (하단 우측) */}
                            <div className="mini-stitchy-reaction">
                                <Stitchy emotion={getStitchyEmotion(item.score)} size="xs" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="history-empty-tip" style={{ marginTop: '3rem' }}>
                <p>더 많은 기록을 쌓아 글로벌 리더로 도약해 보세요!</p>
            </div>
        </div>
    );
};

export default History;
