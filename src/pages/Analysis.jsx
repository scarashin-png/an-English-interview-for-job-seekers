import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import Stitchy from '../components/Stitchy';
import { CheckCircle2, AlertCircle, BarChart, TrendingUp, Zap, MessageSquare, ArrowRight, Play, Square, Volume2, User, Globe } from 'lucide-react';

const Analysis = () => {
    const navigate = useNavigate();
    const { id: level } = useParams();
    const location = useLocation();
    const [userAudioUrl, setUserAudioUrl] = useState(null);
    const [realTranscription, setRealTranscription] = useState('');

    // 오디오 재생 상태 관리
    const [isPlayingUser, setIsPlayingUser] = useState(false);
    const [isPlayingNative, setIsPlayingNative] = useState(false);
    const userAudioRef = React.useRef(null);

    useEffect(() => {
        if (location.state) {
            if (location.state.userAudio) setUserAudioUrl(location.state.userAudio);
            if (location.state.transcription) setRealTranscription(location.state.transcription);
        }

        // 컴포넌트 언마운트 시 오디오 정리
        return () => {
            if (userAudioRef.current) {
                userAudioRef.current.pause();
                userAudioRef.current = null;
            }
            window.speechSynthesis.cancel();
        };
    }, [location.state]);

    const feedbacksByLevel = {
        '1': {
            title: 'Step 1: 1-Minute Intro Analysis',
            summary: realTranscription || "No speech detected.",
            translation: realTranscription ? '방금 말씀하신 내용을 기반으로 분석했습니다. 첫인상은 훌륭하지만 특정 단어의 발음을 교정하면 더 좋겠어요.' : '음성이 인식되지 않았습니다. 다시 한번 시도해 주세요.',
            nativeText: "Hello, I am a passionate candidate who is eager to contribute to your company's growth.",
            tips: [
                { type: 'good', title: '실시간 인식 성공', desc: '대표님의 목소리가 텍스트로 정확히 변환되었습니다.' },
                { type: 'fix', title: '전문화된 어휘', desc: '단순한 단어 대신 직무 전문 용어를 섞어보세요.' }
            ],
            score: realTranscription ? 87 : 0
        },
        '2': {
            title: 'Step 2: Strength & Weakness Analysis',
            summary: realTranscription || "No speech detected.",
            translation: realTranscription ? '강점과 약점을 논리적으로 인터뷰하셨네요! 수치적 성과를 더 강조해 볼까요?' : '음성이 인식되지 않았습니다. 다시 한번 시도해 주세요.',
            nativeText: "My greatest strength is my problem-solving ability, but I sometimes focus too much on details.",
            tips: [
                { type: 'good', title: '논리적 구조', desc: '강점을 먼저 말하는 두괄식 답변이 좋았습니다.' },
                { type: 'fix', title: '약점 보완책', desc: '약점을 말한 뒤 반드시 극복 방안을 짧게 덧붙이세요.' }
            ],
            score: realTranscription ? 92 : 0
        },
        '3': {
            title: 'Step 3: Motivation & Vision Analysis',
            summary: realTranscription || "No speech detected.",
            translation: realTranscription ? '회사에 대한 애정이 느껴지는 답변입니다! 5년 후의 비전을 좀 더 구체적인 직무 성과와 연결해 보세요.' : '음성이 인식되지 않았습니다. 다시 한번 시도해 주세요.',
            nativeText: "I am deeply inspired by this company's innovation, and I want to lead global expansion in 5 years.",
            tips: [
                { type: 'good', title: '비전의 명확성', desc: '회사의 방향성과 본인의 성장을 일치시킨 점이 돋보입니다.' },
                { type: 'fix', title: '구체적 기여', desc: '단순히 "열심히 하겠다" 보다는 구체적으로 어떤 문제를 해결할지 언급하세요.' }
            ],
            score: realTranscription ? 85 : 0
        },
        '4': {
            title: 'Step 4: STAR Technique Analysis',
            summary: realTranscription || "No speech detected.",
            translation: realTranscription ? '경험을 매우 논리적으로 풀어나가셨어요! Action 부분에서 본인의 기술적 역량을 더 부각하면 완벽합니다.' : '음성이 인식되지 않았습니다. 다시 한번 시도해 주세요.',
            nativeText: "In my previous project, I solved a critical bug by analysis and improved efficiency by twenty percent.",
            tips: [
                { type: 'good', title: '수치 활용', desc: '성과를 수치화하여 전달한 점이 매우 설득력 있었습니다.' },
                { type: 'fix', title: '역할 강조', desc: '팀의 성과 속에서도 "내가" 정확히 무엇을 했는지 주어를 명확히 하세요.' }
            ],
            score: realTranscription ? 88 : 0
        },
        '5': {
            title: 'Step 5: Final Impression Analysis',
            summary: realTranscription || "No speech detected.",
            translation: realTranscription ? '마지막까지 열정이 잘 전달되었습니다. 질문을 통해 회사에 대한 깊은 관심을 보여준 것이 신의 한 수였네요!' : '음성이 인식되지 않았습니다. 다시 한번 시도해 주세요.',
            nativeText: "Thank you for the opportunity. I am ready to grow with this company and achieve great things.",
            tips: [
                { type: 'good', title: '열정적인 마무리', desc: '마지막까지 에너지를 유지하며 긍정적인 인상을 남겼습니다.' },
                { type: 'fix', title: '역질문 활용', desc: '회사의 최근 뉴스나 이슈에 대해 질문을 던져보세요.' }
            ],
            score: realTranscription ? 95 : 0
        }
    };

    const currentFeedback = feedbacksByLevel[level] || feedbacksByLevel['1'];

    const playUserAudio = () => {
        if (!userAudioUrl) {
            alert("녹음된 오디오를 찾을 수 없습니다.");
            return;
        }

        if (isPlayingUser) {
            // 정지 로직
            if (userAudioRef.current) {
                userAudioRef.current.pause();
                userAudioRef.current.currentTime = 0;
            }
            setIsPlayingUser(false);
        } else {
            // 재생 로직
            // 기존 오디오 객체가 없으면 생성
            if (!userAudioRef.current) {
                userAudioRef.current = new Audio(userAudioUrl);
                userAudioRef.current.onended = () => setIsPlayingUser(false);
            }
            userAudioRef.current.play().catch(e => {
                console.error("Playback error:", e);
                alert("오디오 재생에 실패했습니다.");
                setIsPlayingUser(false);
            });
            setIsPlayingUser(true);
        }
    };

    const playNativeAudio = () => {
        const synthesis = window.speechSynthesis;
        if (!synthesis) {
            alert("이 브라우저는 TTS를 지원하지 않습니다.");
            return;
        }

        if (isPlayingNative) {
            // 정지 로직
            synthesis.cancel();
            setIsPlayingNative(false);
        } else {
            // 재생 로직
            // 사용자 녹음 텍스트 사용 (없으면 기본 메시지)
            const textToSpeak = realTranscription && realTranscription.trim().length > 0
                ? realTranscription
                : "No speech recognized. Please try recording again.";

            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            utterance.lang = 'en-US';
            utterance.rate = 0.9;

            utterance.onend = () => setIsPlayingNative(false);
            utterance.onerror = () => setIsPlayingNative(false);

            synthesis.speak(utterance);
            setIsPlayingNative(true);
        }
    };

    return (
        <div className="page-analysis fade-in">
            <header className="analysis-summary">
                <Stitchy
                    emotion={currentFeedback.score > 90 ? 'love' : 'happy'}
                    message={currentFeedback.score > 0 ? "대표님의 소중한 답변을 분석했어요!" : "목소리가 들리지 않았어요. 다시 한번 도전해 볼까요?"}
                    size="lg"
                />
                <div className="overall-score glass">
                    <div className="score-circle-lg">
                        <span className="number">{currentFeedback.score}</span>
                        <span className="label">PASS INDEX</span>
                    </div>
                    <div className="score-text">
                        <h2>{currentFeedback.title}</h2>
                        <p>{currentFeedback.score > 0 ? '전반적으로 훌륭한 인터뷰 페이스입니다.' : '녹음이 정상적으로 되지 않았습니다.'}</p>
                    </div>
                </div>
            </header>

            <div className="details-grid">
                <section className="analysis-section glass">
                    <div className="section-title">
                        <BarChart className="icon" />
                        <h3>Interview Delivery</h3>
                    </div>
                    <div className="chart-mockup">
                        <div className="bar-row"><span>Fluency</span><div className="progress"><div className="fill" style={{ width: `${currentFeedback.score}%` }}></div></div></div>
                        <div className="bar-row"><span>Confidence</span><div className="progress"><div className="fill" style={{ width: '88%' }}></div></div></div>
                    </div>
                </section>

                <section className="analysis-section glass">
                    <div className="section-title">
                        <TrendingUp className="icon" />
                        <h3>Core Impression</h3>
                    </div>
                    <div className="keyword-tags">
                        <span className="tag primary">#{level === '1' ? 'Strategic' : 'Logical'}</span>
                        <span className="tag secondary">#English-Fluent</span>
                    </div>
                </section>
            </div>

            {/* 음성 비교 분석 섹션 */}
            <section className="voice-comparison glass fade-in">
                <div className="section-title">
                    <Volume2 className="icon-gold" />
                    <h3>Voice Comparison</h3>
                </div>
                <div className="comparison-container">
                    <div className="voice-track native">
                        <div className="track-info">
                            <Globe size={18} />
                            <span>Native Speaker (AI)</span>
                        </div>
                        <div className="track-controls">
                            <button className="btn-play-mini" onClick={playNativeAudio}>
                                {isPlayingNative ? <Square size={16} fill="white" /> : <Play size={16} fill="white" />}
                            </button>
                            <div className="visual-wave">
                                {[...Array(20)].map((_, i) => <div key={i} className="wave-bar" style={{ height: `${20 + Math.sin(i * 0.5) * 15}px` }}></div>)}
                            </div>
                        </div>
                    </div>
                    <div className="voice-track user">
                        <div className="track-info">
                            <User size={18} />
                            <span>Your Voice (Recorded)</span>
                        </div>
                        <div className="track-controls">
                            <button className="btn-play-mini user-play" onClick={playUserAudio}>
                                {isPlayingUser ? <Square size={16} fill="var(--primary)" /> : <Play size={16} fill="var(--primary)" />}
                            </button>
                            <div className="visual-wave">
                                {[...Array(20)].map((_, i) => <div key={i} className="wave-bar user-bar" style={{ height: `${15 + Math.random() * 20}px` }}></div>)}
                            </div>
                        </div>
                        {userAudioUrl && (
                            <a href={userAudioUrl} download="my_interview.webm" className="download-debug">파일로 저장하기 (재생 안 될 때)</a>
                        )}
                    </div>
                </div>
                <p className="comparison-hint">💡 본인의 목소리를 직접 들으며 강세와 억양을 체크해 보세요!</p>
            </section>

            {/* AI 발음 교정 섹션 */}
            <section className="pronunciation-coach glass fade-in">
                <div className="section-title">
                    <Zap className="icon-gold" />
                    <h3>AI Pronunciation Coach</h3>
                </div>
                <p className="coach-desc">이번 답변에서 가장 중요한 단어들의 발음 포인트입니다.</p>
                <div className="word-correction-list">
                    <div className="word-card">
                        <div className="word-main">
                            <span className="wrong">{level === '1' ? 'Value' : 'Efficient'}</span>
                            <ArrowRight size={16} />
                            <span className="correct">{level === '1' ? 'VAL-ue' : 'ef-FI-cient'}</span>
                        </div>
                        <p className="tip">{level === '1' ? "'V' 발음 시 윗니를 아랫입술에 살짝 대어주세요." : "'FI' 부분에 강한 액센트를 주는 것이 핵심입니다."}</p>
                    </div>
                </div>
            </section>

            <section className="summary-card glass fade-in">
                <div className="section-title">
                    <MessageSquare className="icon-gold" />
                    <h3>Stitchy's Detailed Coaching</h3>
                </div>
                <div className="summary-content">
                    <p className="english-text">{currentFeedback.summary}</p>
                    <div className="translation-box">
                        <p>{currentFeedback.translation}</p>
                    </div>
                </div>
            </section>

            <section className="feedback-center glass">
                <h3>심화 피드백 카드</h3>
                <div className="feedback-cards-container">
                    {currentFeedback.tips.map((tip, idx) => (
                        <div key={idx} className={`f-card ${tip.type}`}>
                            {tip.type === 'good' ? <CheckCircle2 color="#10b981" /> : <AlertCircle color="#f59e0b" />}
                            <div>
                                <h4>{tip.title}</h4>
                                <p>{tip.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div className="bottom-actions">
                <button className="btn-glow" onClick={() => navigate(`/record/${level}`)}>
                    <Zap size={18} fill="white" />
                    <span>재도전하기</span>
                </button>
                <button className="btn-text" onClick={() => navigate('/')}>
                    로드맵으로 돌아가기
                </button>
            </div>
        </div>
    );
};

export default Analysis;
