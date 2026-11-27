# Synapse Voice

[English](#english) | [한국어](#한국어)

---

## English

Multilingual AI character voice chat in a single self-contained HTML app with **0-cost default TTS** and **BYOK Cloud TTS** support.

### Quick Start (1-Line Launch)

```bash
# Option 1: Run directly with npx (once published to npm)
npx synapse-voice

# Option 2: Run from local clone (0 dependencies, Node.js >= 18)
node bin/cli.js
```

By default, the CLI serves on `http://127.0.0.1:4173/`. You can pass `--port <port>` (e.g. `node bin/cli.js --port 4180`) or `--no-open`. Note that browser `IndexedDB` storage is scoped to the port/origin, so keep the same port to preserve your saved characters and chat history.

Or simply double-click `index.html` in your browser — no build step or server required.

### Features

- **3-Tier Independent Language Matrix**: Separate your input language, narrative/action language, and spoken character dialogue + TTS language (`ja-JP`, `en-US`, `ko-KR`, `zh-CN`, `th-TH`).
- **Dialogue-Only Speech Extraction**: Speaks only quoted dialogue while skipping `*...*` narration, with optional pronunciation and meaning annotations.
- **Multi-TTS Engine (Free Default + BYOK)**:
  - **Free Default**: Local Edge-TTS server (`http://127.0.0.1:5050` when running separately) + built-in browser `speechSynthesis` fallback.
  - **BYOK Cloud TTS**: Google Cloud TTS, ElevenLabs, or any Custom OpenAI-compatible `/v1/audio/speech` endpoint (HTTPS or local loopback).
- **Local-First Privacy & Data Flow**: All API keys, character cards, and chat memories are stored in your browser's `IndexedDB` (secret keys are not replicated to `localStorage`). When you select an LLM or BYOK Cloud TTS provider, your browser sends your API key and dialogue text directly to that chosen provider.

---

## 한국어

설치 없이 단일 HTML 파일 또는 한 줄 명령어로 실행하는 **다국어 AI 캐릭터 보이스 채팅**입니다. 기본 무료 음성(Edge-TTS · 브라우저 내장)과 사용자 API 키(BYOK) 기반 클라우드 TTS를 모두 지원합니다.

### 빠른 시작 (한 줄 실행)

```bash
# 방법 1: npx로 바로 실행 (npm 배포 후)
npx synapse-voice

# 방법 2: 로컬 클론에서 실행 (외부 의존성 0개, Node.js >= 18)
node bin/cli.js
```

기본 실행 주소는 `http://127.0.0.1:4173/`입니다. `--port <포트>` 또는 `--no-open` 옵션을 사용할 수 있으며, 브라우저 `IndexedDB` 저장소는 포트(Origin) 단위로 분리되므로 기존 대화·캐릭터 기록을 유지하려면 같은 포트를 사용하세요.

또는 별도 서버 없이 `index.html` 파일을 브라우저로 직접 여셔도 바로 동작합니다.

### 주요 기능

- **3대 언어 독립 매트릭스**: 내 입력 언어 · 소설 지문/해석 언어 · 캐릭터 대사/TTS 음성 언어(`ja-JP`, `en-US`, `ko-KR`, `zh-CN`, `th-TH`)를 각각 독립 설정할 수 있습니다.
- **대사 전용 발화 추출**: `*...*` 행동 지문은 건너뛰고 따옴표 안의 대사만 읽어주며, 발음 표기와 해석을 함께 표시할 수 있습니다.
- **멀티 TTS 엔진 (무료 기본 + BYOK)**:
  - **무료 기본**: 로컬 Edge-TTS 서버(`http://127.0.0.1:5050` 별도 구동 시) + 브라우저 내장 `speechSynthesis` 폴백.
  - **BYOK 클라우드 TTS**: Google Cloud TTS, ElevenLabs, 또는 Custom OpenAI 호환 `/v1/audio/speech` 엔드포인트(HTTPS 또는 로컬 loopback) 선택 가능.
- **로컬 우선 저장 및 데이터 전송 안내**: API 키, 캐릭터 카드, 대화 기록은 모두 브라우저 `IndexedDB`에만 저장됩니다(비밀 키·커스텀 URL은 `localStorage`에 복제되지 않음). 사용자가 LLM 또는 BYOK 클라우드 TTS 공급자를 선택해 실행할 때만 해당 공급자로 키와 대사 텍스트가 직접 전송됩니다.

---

## License

[CC BY-NC 4.0](LICENSE) — Free for personal and non-commercial use. Commercial use requires prior permission from the author.
