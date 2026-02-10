import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Stitchy from '../components/Stitchy';
import { RefreshCw, Mic, ArrowLeft, Square, AlertCircle } from 'lucide-react';

const Record = () => {
    const { level } = useParams();
    const [status, setStatus] = useState('idle'); // idle, recording, analyzing
    const [timeLeft, setTimeLeft] = useState(20);
    const [stitchyDynamicMsg, setStitchyDynamicMsg] = useState('');
    const navigate = useNavigate();

    // Audio & Device Refs
    const mediaRecorderRef = useRef(null);
    const audioChunksRef = useRef([]);
    const timerRef = useRef(null);
    const recognitionRef = useRef(null);
    const [transcription, setTranscription] = useState('');
    const transcriptionRef = useRef('');
    const [audioLevel, setAudioLevel] = useState(0);
    const audioContextRef = useRef(null);
    const analyserRef = useRef(null);
    const animationFrameRef = useRef(null);
    const [micPermission, setMicPermission] = useState('unknown');
    const [audioDevices, setAudioDevices] = useState([]);
    const [selectedDeviceId, setSelectedDeviceId] = useState('');

    const levelMissions = {
        '1': {
            title: 'Step 1: 1-Minute Elevator Pitch',
            mission: '영어 면접의 기본! 1분 내외로 자신의 강점을 포함해 간결하게 자기소개를 해보세요.',
            stitchyMsg: '첫인상이 가장 중요해요. 자신감 있게 시작해볼까요?'
        },
        '2': {
            title: 'Step 2: Strengths & Weaknesses',
            mission: '본인의 가장 큰 강점을 직무와 연결하고, 약점은 어떻게 극복했는지 설명해 보세요.',
            stitchyMsg: '솔직하면서도 전략적인 답변이 필요합니다!'
        },
        '3': {
            title: 'Step 3: Motivation & Vision',
            mission: '이 회사에 지원한 진짜 이유와, 5년 후에 여기서 어떤 인재가 되고 싶은지 말해보세요.',
            stitchyMsg: '회사가 왜 지원자님을 뽑아야 할까요?'
        },
        '4': {
            title: 'Step 4: STAR Technique',
            mission: '가장 도전적이었던 경험(Situation-Task-Action-Result)을 구체적인 실무 성과를 넣어 설명해 보세요.',
            stitchyMsg: '디테일이 신뢰를 만듭니다. 구체적으로 말씀해 주세요!'
        },
        '5': {
            title: 'Step 5: The Final Impression',
            mission: '마지막으로 회사에 대해 궁금한 점이나, 본인의 열정을 보여줄 수 있는 한마디를 남기세요.',
            stitchyMsg: '거의 다 왔어요! 마지막까지 완벽하게 마무리해요!'
        }
    };

    const currentMission = levelMissions[level] || levelMissions['1'];

    useEffect(() => {
        const loadDevices = async () => {
            try {
                // Initial permit check
                await navigator.mediaDevices.getUserMedia({ audio: true });
                const devices = await navigator.mediaDevices.enumerateDevices();
                const audioInputs = devices.filter(d => d.kind === 'audioinput');
                setAudioDevices(audioInputs);
                if (audioInputs.length > 0) setSelectedDeviceId(audioInputs[0].deviceId);
            } catch (err) {
                console.error("Device load error:", err);
            }
        };

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("이 브라우저는 음성 인식을 지원하지 않습니다. 크롬 브라우저를 권장합니다.");
        }

        loadDevices();

        if (navigator.permissions && navigator.permissions.query) {
            navigator.permissions.query({ name: 'microphone' }).then((result) => {
                setMicPermission(result.state);
                result.onchange = () => setMicPermission(result.state);
            }).catch(() => setMicPermission('prompt'));
        }
    }, [level]);

    const startRecording = async () => {
        try {
            const constraints = {
                audio: selectedDeviceId ? { deviceId: { exact: selectedDeviceId } } : true
            };
            const stream = await navigator.mediaDevices.getUserMedia(constraints);
            setMicPermission('granted');

            // Audio Visualizer
            audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
            analyserRef.current = audioContextRef.current.createAnalyser();
            const source = audioContextRef.current.createMediaStreamSource(stream);
            source.connect(analyserRef.current);
            analyserRef.current.fftSize = 256;
            const bufferLength = analyserRef.current.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);

            const updateLevel = () => {
                analyserRef.current.getByteFrequencyData(dataArray);
                let sum = 0;
                for (let i = 0; i < bufferLength; i++) sum += dataArray[i];
                const avg = sum / bufferLength;
                setAudioLevel(avg);
                animationFrameRef.current = requestAnimationFrame(updateLevel);
            };
            updateLevel();

            // Recording
            let mimeType = 'audio/webm';
            if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) mimeType = 'audio/webm;codecs=opus';
            else if (MediaRecorder.isTypeSupported('audio/mp4')) mimeType = 'audio/mp4';

            mediaRecorderRef.current = new MediaRecorder(stream, { mimeType });
            audioChunksRef.current = [];

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data && e.data.size > 0) {
                    audioChunksRef.current.push(e.data);
                }
            };

            mediaRecorderRef.current.onstop = () => {
                const finalChunks = audioChunksRef.current;
                const audioBlob = new Blob(finalChunks, { type: mimeType });

                // Clear up resources
                stream.getTracks().forEach(t => t.stop());
                if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
                if (audioContextRef.current) audioContextRef.current.close();

                if (audioBlob.size === 0) {
                    console.error("Recording produced empty blob");
                    alert("녹음 데이터가 생성되지 않았습니다. 마이크 연결을 확인해 주세요.");
                    setStatus('idle');
                    return;
                }

                const url = URL.createObjectURL(audioBlob);
                setStatus('analyzing');

                setTimeout(() => {
                    navigate(`/analysis/${level}`, {
                        state: {
                            userAudio: url,
                            transcription: transcriptionRef.current || "음성 인식 결과가 없습니다. 마이크에 더 가까이 말씀해 주세요!"
                        }
                    });
                }, 3000);
            };

            // Recognition
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (SpeechRecognition) {
                if (recognitionRef.current) {
                    try { recognitionRef.current.stop(); } catch (e) { }
                }
                recognitionRef.current = new SpeechRecognition();
                recognitionRef.current.continuous = true;
                recognitionRef.current.interimResults = true;
                recognitionRef.current.lang = 'en-US';

                recognitionRef.current.onresult = (event) => {
                    let fullText = '';
                    for (let i = 0; i < event.results.length; i++) {
                        fullText += event.results[i][0].transcript;
                    }
                    setTranscription(fullText);
                    transcriptionRef.current = fullText;
                };

                recognitionRef.current.onerror = (event) => {
                    console.error("Speech recognition error:", event.error);
                    if (event.error === 'no-speech') {
                        setStitchyDynamicMsg('아직 목소리가 잘 안 들려요. 조금 더 크게 말씀해 주시겠어요?');
                    }
                };

                recognitionRef.current.onend = () => {
                    // Automatically restart if still recording
                    if (status === 'recording' && recognitionRef.current) {
                        try { recognitionRef.current.start(); } catch (e) { }
                    }
                };

                try {
                    recognitionRef.current.start();
                } catch (e) {
                    console.error("Recognition start failed:", e);
                }
            }

            mediaRecorderRef.current.start();
            setStatus('recording');
            setTimeLeft(20);
            setStitchyDynamicMsg('대표님의 목소리를 기다리고 있어요! 큰 소리로 말씀해 주세요.');
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        stopRecordingInternal();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } catch (err) {
            console.error("Mic start error:", err);
            setMicPermission('denied');
        }
    };

    const stopRecordingInternal = () => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
            mediaRecorderRef.current.stop();
            if (recognitionRef.current) recognitionRef.current.stop();
            if (timerRef.current) clearInterval(timerRef.current);
        }
    };

    useEffect(() => {
        return () => { if (timerRef.current) clearInterval(timerRef.current); };
    }, []);

    return (
        <div className="page-record fade-in">
            <header className="record-header-nav">
                <button className="btn-back" onClick={() => navigate('/')}><ArrowLeft size={24} /></button>
                <h3>Interview Training: Level {level}</h3>
            </header>

            <div className="record-character-area">
                <Stitchy
                    emotion={status === 'recording' ? (audioLevel > 5 ? 'wow' : 'happy') : status === 'analyzing' ? 'think' : 'happy'}
                    message={status === 'recording' ? (audioLevel > 5 ? '앗! 목소리가 아주 잘 들려요!' : stitchyDynamicMsg) : status === 'analyzing' ? '분석 중...' : currentMission.stitchyMsg}
                />
            </div>

            <div className={`recorder-box glass ${status} ${micPermission === 'denied' ? 'permission-denied' : ''}`}>
                {micPermission === 'denied' && (
                    <div className="mic-guidance-overlay">
                        <AlertCircle size={48} color="#ef4444" />
                        <h3>마이크 권한이 필요합니다</h3>
                        <p>주소창 왼쪽 자물쇠(🔒) 아이콘을 눌러 허용해 주세요.</p>
                        <button className="btn-retry-mic" onClick={() => window.location.reload()}>새로고침</button>
                    </div>
                )}

                {status === 'idle' && micPermission !== 'denied' && (
                    <div className="state-idle">
                        {audioDevices.length > 1 && (
                            <div className="device-selector">
                                <label>🎤 사용할 마이크 선택</label>
                                <select value={selectedDeviceId} onChange={(e) => setSelectedDeviceId(e.target.value)}>
                                    {audioDevices.map(d => <option key={d.deviceId} value={d.deviceId}>{d.label || `Microphone ${d.deviceId.slice(0, 5)}`}</option>)}
                                </select>
                            </div>
                        )}
                        <div className="pulse-mic-outer" onClick={startRecording}>
                            <div className="pulse-mic-inner"><Mic size={48} /></div>
                        </div>
                        <h2>START LEVEL {level}</h2>
                        <p>최대 20초간 녹음됩니다.</p>
                    </div>
                )}

                {status === 'recording' && (
                    <div className="state-recording">
                        <div className="audio-meter">
                            <div className="audio-level-bar" style={{ width: `${Math.min(audioLevel * 3, 100)}%` }}></div>
                        </div>
                        <div className={`signal-status ${audioLevel > 2 ? 'active' : 'silent'}`}>
                            {audioLevel > 2 ? '● 신호 감지 중' : '○ 소리를 기다리는 중...'}
                        </div>
                        <h2 className="text-danger">RECORDING... {timeLeft}s</h2>
                        <button className="btn-stop-recording" onClick={stopRecordingInternal}>
                            <Square size={20} fill="white" /><span>STOP</span>
                        </button>
                    </div>
                )}

                {status === 'analyzing' && (
                    <div className="state-analyzing">
                        <div className="spaceship-loader">
                            <span className="rocket-icon">🚀</span>
                            <div className="rocket-flame"></div>
                        </div>
                        <h2 className="analysis-status-text">ANALYZING...</h2>
                    </div>
                )}
            </div>

            <div className="guide-box glass">
                <h3>미션: {currentMission.title}</h3>
                <p>{currentMission.mission}</p>
            </div>
        </div>
    );
};

export default Record;
