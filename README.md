# 심리상담 서비스
<img width="1470" height="771" alt="스크린샷 2025-11-21 오전 10 14 01" src="https://github.com/user-attachments/assets/5cd8e044-f1f2-4494-9182-a76e2b63afe0" />

AI 기반의 한 페이지 심리상담 채팅 서비스입니다.
Claude Code 바이브 코딩으로 구현했습니다.

## 주요 기능

- **AI 심리상담**: GPT-4o-mini 모델을 사용한 전문적인 심리상담
- **대화 히스토리**: 브라우저 localStorage를 통한 세션 관리
- **실시간 채팅**: 스트리밍 응답으로 자연스러운 대화
- **개인정보 보호**: 모든 데이터는 클라이언트에만 저장
- **반응형 디자인**: 모바일과 데스크톱 모두 지원
- **접근성**: 키보드 네비게이션 및 스크린 리더 지원
- **테마 설정**: 라이트/다크/시스템 테마
- **글꼴 크기 조절**: 작게/보통/크게 옵션

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일을 프로젝트 루트에 생성하고 다음 내용을 추가하세요:

```env
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_APP_NAME=심리상담 서비스
```

**OpenAI API 키 발급 방법:**
1. [OpenAI 웹사이트](https://platform.openai.com/)에 가입/로그인
2. API Keys 섹션으로 이동
3. "Create new secret key" 클릭
4. 생성된 키를 `.env.local` 파일에 입력

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 빌드 및 배포

### 프로덕션 빌드

```bash
npm run build
```

### 프로덕션 서버 실행

```bash
npm start
```

## 기술 스택

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui
- **AI**: OpenAI GPT-4o-mini
- **Storage**: Browser localStorage
- **Icons**: Lucide React
- **Fonts**: Geist Sans, Geist Mono

## 프로젝트 구조

```
├── app/                    # Next.js App Router
│   ├── api/chat/          # OpenAI API 엔드포인트
│   ├── globals.css        # 글로벌 스타일
│   ├── layout.tsx         # 루트 레이아웃
│   └── page.tsx           # 메인 페이지
├── components/            # React 컴포넌트
│   ├── chat/             # 채팅 관련 컴포넌트
│   └── settings/         # 설정 관련 컴포넌트
├── lib/                  # 유틸리티 및 타입
│   ├── storage.ts        # localStorage 관리
│   ├── theme-context.tsx # 테마 컨텍스트
│   ├── types.ts          # TypeScript 타입
│   └── utils.ts          # 유틸리티 함수
└── .env.local           # 환경 변수 (생성 필요)
```

## 사용 방법

1. **새 상담 시작**: 사이드바의 "새 상담 시작" 버튼 클릭
2. **메시지 입력**: 하단 입력창에 고민이나 감정 입력
3. **AI 응답**: 실시간으로 심리상담사 AI의 응답 확인
4. **세션 관리**: 사이드바에서 이전 상담 기록 확인
5. **설정 변경**: 설정 버튼을 통해 테마 및 글꼴 크기 조절
6. **데이터 관리**: 상담 기록 내보내기 또는 전체 삭제

## 개인정보 보호

- 모든 대화 내용은 브라우저의 localStorage에만 저장됩니다
- 서버에는 대화 내용이 저장되지 않습니다
- OpenAI API는 응답 생성 목적으로만 사용됩니다
- 브라우저 데이터를 삭제하면 모든 기록이 제거됩니다

## 배포

Vercel, Netlify 등 정적 사이트 호스팅 서비스에 배포할 수 있습니다:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/counseling-chat)

환경 변수 `OPENAI_API_KEY`를 배포 환경에서도 설정해야 합니다.
