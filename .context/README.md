# PDP Asset Generator - 공유 컨텍스트

이 폴더는 **Claude Code**, **Codex**, **Gemini CLI** 3개의 AI가 작업 상태를 공유하기 위한 공간입니다.

## 파일 구조

| 파일 | 용도 | 업데이트 시점 |
|------|------|--------------|
| `PROGRESS.md` | 전체 진행 체크리스트 | 작업 완료 시 |
| `CURRENT_TASK.md` | 현재 진행 중인 작업 | 작업 시작/종료 시 |
| `ARCHITECTURE.md` | 아키텍처 결정 사항 | 구조 변경 시 |
| `HANDOFF.md` | AI 간 인수인계 노트 | 작업 전환 시 |

## 사용 규칙

### 작업 시작 전
1. `CURRENT_TASK.md` 확인 - 진행 중인 작업이 있는지
2. `HANDOFF.md` 확인 - 이전 AI의 노트 확인
3. `PROGRESS.md` 확인 - 전체 진행 상황 파악

### 작업 완료 후
1. `PROGRESS.md` - 완료 항목 체크 `[x]`
2. `HANDOFF.md` - 다음 AI를 위한 노트 작성
3. `CURRENT_TASK.md` - 현재 작업 상태 업데이트

### 아키텍처 변경 시
- `ARCHITECTURE.md`에 결정 사항과 이유 기록

## 기획 문서 위치

상세 기획서: `/pdp-asset-generator-prompt.md`
