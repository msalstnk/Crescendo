# NOIR BAND 프론트엔드

블랙&화이트 기반의 밴드 동아리 관리 웹 프론트엔드입니다.

## 실행
1. `index.html`, `styles.css`, `app.js`를 같은 폴더에 둡니다.
2. VS Code의 Live Server 또는 간단한 로컬 웹서버로 `index.html`을 실행합니다.

## 포함 기능
- 대시보드: 팀/합주/악보 현황과 다가오는 합주
- 합주팀 관리: 팀 목록, 검색, 새 팀 등록(현재 브라우저 메모리 내 샘플 동작)
- 합주 시간 관리: 월간 달력, 날짜별 일정 조회, 일정 등록(현재 브라우저 메모리 내 샘플 동작)
- 악보 라이브러리: 키워드/장르 필터, Google Drive 검색 API 연결 지점

## 백엔드 연결
`app.js` 상단의 `API_BASE`, `USE_MOCK_DATA`를 확인하세요.
- 샘플 데이터로 화면을 확인하려면 `USE_MOCK_DATA = true`
- 실제 API 연결 시 `USE_MOCK_DATA = false`로 바꾸고 fetch 경로 및 응답 필드를 백엔드에 맞게 조정하세요.

예상 API 계약(필요에 따라 변경):
- `GET /api/teams`
- `POST /api/teams`
- `GET /api/rehearsals?from=YYYY-MM-DD&to=YYYY-MM-DD`
- `POST /api/rehearsals`
- `GET /api/sheets/search?q=검색어`

Google Drive OAuth 인증 및 파일 검색은 프론트엔드에 비밀키를 넣지 말고 백엔드에서 처리하세요. 악보 검색 API는 파일명/아티스트/태그와 Drive 파일의 `webViewLink` 등을 반환하도록 설계하면 좋습니다.
