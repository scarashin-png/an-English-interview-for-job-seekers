# 🎨 Global Pitch Perfector - Design System

이 문서는 **'글로벌 피칭 퍼펙터'** 프로젝트의 일관된 디자인과 사용자 경험을 위한 가이드입니다.

---

## ✨ 1. 브랜드 컨셉
- **키워드**: 신뢰, 전문성, 글로벌, 혁신, 성취
- **철학**: "언어의 장벽을 넘어, 대표님의 진심이 전 세계에 닿도록 돕습니다."
- **분위기**: 미래지향적인 다크 모드와 세련된 글래스모피즘(Glassmorphism) 스타일

---

## 🎨 2. 컬러 팔레트 (Color Palette)

### 코어 컬러
- **Primary (Electric Blue)**: `#3B82F6` - 신뢰감 있고 스마트한 메인 컬러
- **Secondary (Emerald Green)**: `#10B981` - '완벽함', '성공'을 상징하는 피드백 컬러
- **Accent (Amber Sunrise)**: `#F59E0B` - '주의', '진행 중'을 나타내는 포인트 컬러
- **Danger (Rose Pink)**: `#EF4444` - '오류', '재녹음' 필요 항목

### 배경 및 텍스트
- **Background (Deep Navy)**: `#0F172A` - 눈이 편안한 깊은 네이비 배경
- **Surface (Glass)**: `rgba(30, 41, 59, 0.7)` - 카드 및 모달용 반투명 배경
- **Text (Primary)**: `#F8FAFC` - 가독성 높은 연한 그레이/화이트
- **Text (Secondary)**: `#94A3B8` - 설명글용 차분한 그레이

---

## 🔡 3. 타이포그래피 (Typography)
- **폰트**: 'Inter', 'Outfit' (Google Fonts)
- **Headings**:
  - `h1`: 3.5rem / 700 / Bold / Tracking Tight
  - `h2`: 2.25rem / 600 / SemiBold
- **Body**:
  - `p`: 1rem / 400 / Regular / Leading Relaxed

---

## 🍱 4. 주요 UI 컴포넌트 스타일

### 1. Recording Card (녹음 카드)
- 배경: Glassmorphism (`backdrop-filter: blur(12px)`)
- 테두리: `1px solid rgba(255, 255, 255, 0.1)`
- 애니메이션: 녹음 중일 때 외곽선에 `Pulse` 효과

### 2. Feedback Chip (피드백 칩)
- 형태: Rounded-full
- 색상: 피드백 점수에 따라 초록/노란/빨간색 그라데이션 적용

### 3. Action Button
- 기본: Solid Primary with Hover Scale (1.05)
- 외곽선: 투명도 있는 화이트 테두리

---

## 🗺️ 5. 사용자 흐름 (User Flow)
1. **Landing**: "글로벌 비즈니스의 시작" 메시지와 강력한 비주얼
2. **Record**: 원버튼 인터페이스로 간편하게 목소리 녹음
3. **Analyze**: AI가 실시간으로 문맥, 톤, 억양 분석 (로딩 중 우주선 애니메이션)
4. **Result**: 글로벌 기준 대비 나의 점수와 구체적인 개선 제안(Comparison) 대시보드

---

## 🛠️ 6. 기술 스택
- **Framework**: React (Vite)
- **Backend/DB**: Firebase (Hosting, Firestore)
- **Payment**: PayPal SDK Integration
- **Styling**: Vanilla CSS (Custom Properties 활용)
- **Icons**: Lucide React
- **Animations**: CSS Transitions & Keyframes
