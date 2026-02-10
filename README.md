
# 🐣 스티치 웹 서비스 (Stitchy Web Service)

> **"Global Interview Pass"** - 1인 기업 대표님을 위한 AI 영어 면접 마스터 솔루션! 🚀

---

## 🛠️ 1. 프로젝트 실행 방법 (로컬)

이 프로젝트는 **React + Vite** 기반으로 만들어졌습니다.

1. **터미널(Terminal)** 열기 (VS Code 등)
2. **의존성 설치**:
   ```bash
   npm install
   ```
3. **개발 서버 실행**:
   ```bash
   npm run dev
   ```
4. **브라우저 접속**: `http://localhost:5173` (또는 터미널에 뜬 주소)

---

## 🚀 2. 배포 방법 (GitHub + Netlify) - *가장 쉬운 방법!*

대표님 컴퓨터에는 **Git**이 설치되어 있지 않아서, 가장 쉬운 **'GitHub Desktop'**을 이용한 배포 방법을 안내해 드립니다!

### 📌 1단계: GitHub Desktop 설치 및 로그인
1. [GitHub Desktop 다운로드](https://desktop.github.com/) 후 설치합니다.
2. 실행 후 **GitHub 계정으로 로그인**합니다.

### 📌 2단계: 프로젝트 추가 (Add Repository)
1. GitHub Desktop 메뉴에서 **File > Add local repository...** 클릭.
2. `Choose...` 버튼 클릭 후, 아래 경로 선택:
   - `c:\Users\Admin\스티치웹서비스`
3. **'Add Repository'** 클릭. (경고창이 뜨면 'Create a Repository' 클릭 -> 'Create Repository' 버튼)

### 📌 3단계: GitHub에 업로드 (Publish)
1. 상단의 **'Publish repository'** 버튼 클릭.
2. Name: `stitchy-web-service` (원하는 이름)
3. **'Keep this code private' 체크 해제** (무료 배포를 위해 Public 추천, Private도 가능)
4. **'Publish Repository'** 버튼 클릭! (끝! 🎉)

### 📌 4단계: Netlify로 배포 (Deploy)
1. [Netlify](https://www.netlify.com/) 로그인.
2. **'Add new site'** -> **'Import from an existing project'**.
3. **GitHub** 선택 -> 방금 올린 `stitchy-web-service` 선택.
4. **'Show advanced'** 클릭 후 **Environmental variables**에 아래 키 추가:
   - Key: `VITE_PAYPAL_CLIENT_ID`
   - Value: `AcL6YzVBwspepP-0zSYmJNyZ-Ele2uchE87j1sF0vSofrv3MNgKRyZtWmQPwLxRU38TWqHUC2coSGUDx`
5. **'Deploy site'** 클릭! 🚀

---

## 🔐 3. 보안 주의사항 (중요!)

- `.env` 파일에는 **결제 API Key**가 들어있습니다. 이 파일은 **GitHub에 절대 올라가지 않도록** `.gitignore` 처리되어 있습니다.
- 배포 시에는 **Netlify 설정(Environment Variables)**에 직접 키를 등록해야 결제가 정상 작동합니다.

---

## ✨ 4. 주요 기능

- **🎤 실시간 음성 분석 (Record)**: 사용자의 답변을 듣고 즉각적인 피드백 제공.
- **📊 심층 분석 (Analysis)**: 발음, 유창성, 자신감 등을 시각적으로 분석.
- **🗣️ 원어민 AI 비교**: 내 목소리와 원어민 AI(내 스크립트 기반) 비교 청취.
- **📈 성장 기록 (History)**: 연습 횟수와 점수 변화를 타임라인으로 확인.
- **💰 부분 유료화 (Billing)**: Step 1 무료 체험 후, Step 2~5 유료 결제 (PayPal 연동).

---

© 2026 Stitchy Web Service. All rights reserved.
