import React from 'react';
import { useNavigate } from 'react-router-dom';
import Stitchy from '../components/Stitchy';
import { Check, ArrowLeft, CreditCard } from 'lucide-react';

const Billing = () => {
    const navigate = useNavigate();

    const [isPaid, setIsPaid] = React.useState(false);

    React.useEffect(() => {
        // 이미 결제했는지 확인
        const premiumStatus = localStorage.getItem('isPremium');
        if (premiumStatus === 'true') {
            setIsPaid(true);
            return; // 이미 결제했으면 페이팔 버튼 로드 안 함
        }

        // PayPal SDK 동적 로드 (환경변수에서 ID 로드)
        const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;
        const script = document.createElement("script");
        script.src = `https://www.paypal.com/sdk/js?client-id=${clientId}&currency=USD`;
        script.async = true;
        script.onload = () => {
            if (window.paypal && document.getElementById('paypal-button-container')) {
                // 기존에 렌더링된 버튼이 있다면 초기화 (React strict mode 대응)
                const container = document.getElementById('paypal-button-container');
                if (container) container.innerHTML = '';

                window.paypal.Buttons({
                    createOrder: (data, actions) => {
                        return actions.order.create({
                            purchase_units: [{
                                amount: { value: '7.00' }
                            }]
                        });
                    },
                    onApprove: (data, actions) => {
                        return actions.order.capture().then((details) => {
                            // alert('Transaction completed by ' + details.payer.name.given_name);
                            // 결제 성공 처리!
                            alert(`환영합니다, ${details.payer.name.given_name}님! 이제 프리미엄 멤버입니다! 🎉`);
                            localStorage.setItem('isPremium', 'true'); // 브라우저에 저장

                            // Navbar 즉시 업데이트를 위한 이벤트 발생
                            window.dispatchEvent(new Event('premium-update'));
                            window.dispatchEvent(new Event('storage')); // 다른 탭 동기화용

                            setIsPaid(true); // 상태 업데이트
                            setTimeout(() => navigate('/'), 1000); // 1초 뒤 홈으로 이동
                        });
                    },
                    onError: (err) => {
                        console.error('PayPal Error:', err);
                        alert('결제 중 오류가 발생했어요. 다시 시도해 주세요.');
                    }
                }).render('#paypal-button-container');
            }
        };
        document.body.appendChild(script);

        return () => {
            // 스크립트 제거 (클린업)
            if (document.body.contains(script)) {
                document.body.removeChild(script);
            }
        };
    }, [navigate]);

    return (
        <div className="page-billing fade-in">
            <header className="billing-header">
                <button className="btn-back" onClick={() => navigate(-1)}>
                    <ArrowLeft size={24} />
                </button>
                <Stitchy emotion="love" message="합격의 기쁨을 함께 나누고 싶어요! 프리미엄 패스로 최종 합격까지 달릴까요?" size="sm" />
            </header>

            <h1 className="title-gradient">Interview Pass Plans</h1>

            <div className="pricing-grid">
                <div className="pricing-card glass">
                    <div className="plan-name">Free</div>
                    <div className="plan-price">$0 <span>/ month</span></div>
                    <ul className="plan-features">
                        <li><Check size={16} /> 1단계: 1분 자기소개 무제한</li>
                        <li><Check size={16} /> 기본 발음 및 속도 분석</li>
                    </ul>
                    <button className="btn-plan-selected" disabled>Current Plan</button>
                </div>

                <div className="pricing-card glass popular">
                    <div className="badge-popular">PASS GUARANTEED</div>
                    <div className="plan-name">Pro</div>
                    <div className="plan-price">$7 <span>/ month</span></div>
                    <ul className="plan-features">
                        <li><Check size={16} /> 전 단계(1~5단계) 핵심 질문 오픈</li>
                        <li><Check size={16} /> AI 심화 문법 및 어휘 추천</li>
                        <li><Check size={16} /> 기업별 맞춤 예상 질문 생성</li>
                        <li><Check size={16} /> 면접 답변 음성 기록 무제한 저장</li>
                    </ul>

                    {/* --- PayPal 버튼 영역 --- */}
                    {/* --- PayPal 버튼 영역 (결제 안 했을 때만 보임) --- */}
                    {!isPaid ? (
                        <div id="paypal-button-container" style={{ marginTop: '1rem' }}></div>
                    ) : (
                        <div className="paid-success-message" style={{ marginTop: '1rem', color: '#4CAF50', fontWeight: 'bold' }}>
                            ✅ 이미 프리미엄 멤버십을 이용 중입니다!
                        </div>
                    )}
                    <p className="billing-note">결제 즉시 스티치와 함께 합격으로 달려가요!</p>
                </div>
            </div>

            <div className="billing-footer">
                <p>안전한 결제를 위해 PayPal과 함께합니다. 합격의 그날까지 응원합니다!</p>
            </div>
        </div>
    );
};

export default Billing;
