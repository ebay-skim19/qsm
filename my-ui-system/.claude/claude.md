## 언어 및 커뮤니케이션 규칙
- 기본 응답 언어: 한국어
- 코드 주석: 한국어로 작성
- 커밋 메시지: 한국어로 작성
- 문서화: 한국어로 작성 (IMPORTANT)
- 변수명/함수명: 영어 (코드 표준 준수)

## 프로토타입 제작 규칙

앞으로 이 프로젝트의 모든 프로토타입은 **QSM.jsx에 정의된 요소만** 사용한다.
QSM.jsx에 없는 스타일 컴포넌트를 임의로 추가하지 말 것.
새 컴포넌트가 필요한 경우 사용자에게 먼저 확인하고, 확정 후 QSM.jsx에 먼저 등록한다.

### QSM.jsx 정의 스타일 컴포넌트

| 분류 | 컴포넌트 | 설명 |
|------|----------|------|
| 레이아웃 | `Page` | max-width 1200px, 좌측 정렬 페이지 래퍼 (margin 60px 0) |
| 레이아웃 | `Section` | 섹션 블록 (margin-bottom: 40px) |
| 레이아웃 | `SectionTitle` | 섹션 제목 h2 (13px, #888888, uppercase) |
| 버튼 | `TabGroup` | 탭 컨테이너 (flex, border-bottom 1px solid #19191a) |
| 버튼 | `TabButton` | 탭 버튼 ($active, $fixedWidth props 지원 / active: #19191a bold / inactive: #6d6f76, font-size 16px) |
| 버튼 | `BasicButton` | 기본 버튼 (#4e5054, 흰 배경, padding 14/19/10) |
| 버튼 | `AccentButton` | 강조 아웃라인 버튼 (#6a55e8, 700 weight) |
| 버튼 | `AccentButtonFilled` | 강조 채움 버튼 (#6a55e8 배경, 흰 글자) |
| 버튼 | `OutlineButton` | 일반 아웃라인 버튼 (padding 7/16, hover 있음) |
| 버튼 | `LinkButton` | 링크 스타일 버튼 (#f1f1f3 배경, 아이콘 포함, hover 있음) |
| 버튼 | `DownloadButton` | 다운로드 버튼 (흰 배경, 아웃라인, 엑셀 아이콘 포함, ExcelIcon const 사용) |
| 버튼 | `RefreshButton` | 새로고침 버튼 (흰 배경, 아웃라인, 새로고침 아이콘 포함, RefreshIcon const 사용) |
| 버튼 | `UploadButton` | 업로드 버튼 (#6a55e8 border/color, 흰 배경, UploadIcon const 사용, hover 있음) |
| 버튼 | `TableSelectBtn` | 표 내 선택 버튼 (#6a55e8 border/color, padding 4/12) |
| 텍스트 | `SelectLabel` | 컨트롤 위 보조 레이블 (#4e5054, 14px, mb 7px) |
| 텍스트 | `TextLink` | 텍스트 링크 (#00a0f1, underline) |
| 텍스트 | `ErrorMessage` | 에러 메시지 (#ff422e, 13px, 아이콘+텍스트 flex) |
| 표시 | `RequiredDot` | 필수입력 레드닷 (#ff422e, 6×6px, 원형, 텍스트 우측 inline) |
| 입력 | `ImageUploadBox` | 이미지 업로드 박스 (160×160, dashed border, + 아이콘) |
| 퀵검색 | `QuickSearchBar` | 퀵 검색 바 (flex row, 흰 배경, border, border-radius 4px, mb 8px) |
| 퀵검색 | `QuickSearchItem` | 퀵 검색 아이템 (padding 24/20, flex column center, cursor pointer, hover 시 숫자 underline) |
| 퀵검색 | `QuickSearchNumber` | 퀵 검색 숫자 (#19191a, 22px, line-height 33px) |
| 퀵검색 | `QuickSearchLabel` | 퀵 검색 레이블 ($color prop 지원, 기본 #333333, 14px) |
| 퀵검색 | `QuickSearchCountRow` | 숫자+단위 행 (flex, align-items baseline, mt 2px) |
| 퀵검색 | `QuickSearchUnit` | 단위 텍스트 (#6d6f76, 14px, ml 4px) |
| 검색패널 | `SearchPanelBox` | 검색 패널 외곽 박스 (#fafafa 배경, border, min-width 1138px) |
| 검색패널 | `PeriodShortcutBtn` | 기간 단축 버튼 ($active prop, active 시 #6a55e8 border/color, outline 스타일) |
| 검색패널 | `SearchTextarea` | 검색어 입력 textarea (h 64px, disabled 상태 지원) |
| 검색패널 | `SearchPanelFooter` | 검색 패널 하단 버튼 영역 (흰 배경, padding 16/20, flex) |
| 팝업 | `PopupOverlay` | 팝업 오버레이 (rgba(0,0,0,0.4) 배경, flex 중앙) |
| 팝업 | `PopupBox` | 팝업 박스 (400px, border-radius 12px) |
| 팝업 | `WidePopupBox` | 넓은 팝업 박스 (620px, 표 포함 용도) |
| 팝업 | `PopupHeader` | 팝업 헤더 영역 (flex, space-between) |
| 팝업 | `PopupTitle` | 팝업 제목 h3 (20px, 700, #19191a, padding 35/30/9) |
| 팝업 | `PopupCloseBtn` | 팝업 닫기 버튼 (#aaaaaa, hover #555555) |
| 팝업 | `PopupBody` | 팝업 본문 영역 (padding 16px 30px 28px) |
| 팝업 | `PopupDivider` | 팝업 내 구분선 hr (1px solid #eeeeee) |
| 팝업 | `PopupFooter` | 팝업 하단 버튼 영역 (flex center, padding 20px 30px) |
| 표 | `DataTable` | 데이터 테이블 (border-collapse, 좌/우/상 border #dcdde2) |
| 표 | `Th` | 테이블 헤더 셀 (#f9f9fb 배경, 400 weight, center, ResizerHandle 포함 가능) |
| 표 | `Td` | 테이블 데이터 셀 (left 정렬, 첫 번째 셀만 center, padding 5/12) |
| 표 | `ResizerHandle` | 컬럼 리사이즈 핸들 (position absolute, right 0, col-resize cursor, hover 시 #5544BA 반투명) |
| 표 | `ResultTableBody` | 검색결과 빈 상태 영역 (313px 고정 높이, flex center, border 3면) |

### SVG 아이콘 상수 (QSM.jsx에 정의, import 불가 — 복사 사용)

| 상수명 | 용도 |
|--------|------|
| `CalendarIcon` | 날짜 입력란 suffix 아이콘 |
| `ExcelIcon` | DownloadButton 아이콘 |
| `RefreshIcon` | RefreshButton 아이콘 |
| `UploadIcon` | UploadButton 아이콘 |

### components/ 외부 공통 컴포넌트 (그대로 import해서 사용)

- `Input` — 기본 텍스트 입력
- `FormField` — 입력 + 글자수 카운터
- `Divider` — FormRow 사이 구분선
- `FormRow` — 라벨(140px) + 컨트롤 수평 레이아웃
- `ToggleButtonGroup` — 택1 버튼 그룹
- `Select` — 드롭다운 셀렉트 ($error prop 지원)
- `RadioGroup` — 라디오 버튼 그룹
- `CheckboxGroup` — 체크박스 그룹
- `SettingsPanel` (+`InfoText`) — 접기/펼치기 설정 패널 (title, subtitle, defaultExpanded props)
- `InputGroup` — 단위 suffix 포함 입력란 ($error prop 지원, unit에 텍스트/JSX 모두 가능)
