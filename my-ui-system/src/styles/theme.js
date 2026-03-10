const theme = {
  colors: {
    // 주요 색상
    primary: '#5544BA',       // UI System v1 기준 primary
    accent: '#6a55e8',        // QSM 실제 강조 색상 (버튼, 링크, 활성 border)

    // 텍스트
    textDark: '#19191a',      // 진한 텍스트 (팝업 타이틀, 탭 활성, 강한 제목)
    text: '#4e5054',          // 기본 텍스트 (th, td, 일반 본문)
    textMuted: '#6d6f76',     // 보조 텍스트 (탭 비활성, 단위)
    textSubtitle: '#888888',  // 섹션 타이틀, 패널 부제목
    textDisabled: '#aaaaaa',  // 비활성/닫기 버튼

    // 배경
    bg: '#ffffff',            // 기본 배경
    formBg: '#fafafa',        // 폼/패널 배경
    tableHeaderBg: '#f9f9fb', // 테이블 헤더 배경
    disabledBg: '#f1f1f3',   // 비활성 입력 배경
    accentHoverBg: '#f5f3ff', // accent 버튼 hover 배경

    // 테두리
    border: '#dcdde2',        // 기본 border
    borderLight: '#dddddd',   // 패널/input border
    borderMuted: '#cccccc',   // 비활성/연한 border
    borderDash: '#c8c9cf',    // dashed border (ImageUploadBox)

    // 상태 색상
    error: '#ff422e',         // 에러, 품절, RequiredDot
    link: '#00a0f1',          // 텍스트 링크, 판매중 강조
    notice: '#FF2080',        // InfoText 안내 문구
  },
  borderRadius: '4px',
  baseFontSize: '14px',
};

export default theme;
