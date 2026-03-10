import { useState, useRef } from 'react';
import styled from 'styled-components';
import Input from './components/Input';
import FormField from './components/FormField';
import Divider from './components/Divider';
import FormRow from './components/FormRow';
import ToggleButtonGroup from './components/ToggleButtonGroup';
import Select from './components/Select';
import RadioGroup from './components/RadioGroup';
import CheckboxGroup from './components/CheckboxGroup';
import SettingsPanel, { InfoText } from './components/SettingsPanel';
import InputGroup from './components/InputGroup';
import theme from './styles/theme';

const Page = styled.div`
  max-width: 1200px;
  margin: 60px 0;
  padding: 0 24px;
  font-family: sans-serif;
  font-size: ${theme.baseFontSize};
  color: ${theme.colors.text};
`;

const Section = styled.section`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h2`
  font-size: 13px;
  font-weight: 600;
  color: #888888;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0 0 12px;
`;

const BasicButton = styled.button`
  color: #4e5054;
  background-color: #fff;
  border: 1px solid #dcdde2;
  border-radius: 3px;
  padding: 14px 19px 10px;
  font-size: 14px;
  line-height: 20px;
  display: inline-block;
  cursor: pointer;
`;

const AccentButton = styled.button`
  color: #6a55e8;
  background-color: #fff;
  border: 1px solid #6a55e8;
  border-radius: 3px;
  margin-left: 8px;
  padding: 14px 19px 10px;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  display: inline-block;
  cursor: pointer;
`;

const AccentButtonFilled = styled.button`
  color: #fff;
  background-color: #6a55e8;
  border: 1px solid #6a55e8;
  border-radius: 3px;
  margin-left: 8px;
  padding: 14px 19px 10px;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  display: inline-block;
  cursor: pointer;
`;

const SelectLabel = styled.p`
  color: #4e5054;
  margin-bottom: 7px;
  font-size: 14px;
  margin-top: 0;
`;

const LinkButton = styled.button`
  color: #6a55e8;
  background-color: #f1f1f3;
  border: 1px solid #dcdde2;
  border-radius: 3px;
  padding: 8px 15px;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;

  &:hover {
    border-color: #4e5054;
    background-color: #e3e3e6;
  }
`;

const DownloadButton = styled.button`
  color: #4e5054;
  background-color: #fff;
  border: 1px solid #dcdde2;
  border-radius: 3px;
  padding: 7px 16px;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;

  &:hover {
    border-color: #4e5054;
  }
`;

const RefreshButton = styled.button`
  color: #4e5054;
  background-color: #fff;
  border: 1px solid #dcdde2;
  border-radius: 3px;
  padding: 7px 16px;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;

  &:hover {
    border-color: #4e5054;
  }
`;

const UploadButton = styled.button`
  color: #6a55e8;
  background-color: #fff;
  border: 1px solid #6a55e8;
  border-radius: 3px;
  padding: 7px 16px;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;

  &:hover {
    background-color: #f5f3ff;
  }
`;

const ImageUploadBox = styled.button`
  text-indent: -9999px;
  cursor: pointer;
  background-color: #fff;
  border: 1px dashed #c8c9cf;
  border-radius: 0;
  width: 160px;
  height: 160px;
  margin-bottom: 12px;
  display: block;
  position: relative;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    background-color: #d0d1d8;
    transform: translate(-50%, -50%);
  }

  &::before {
    width: 24px;
    height: 2px;
  }

  &::after {
    width: 2px;
    height: 24px;
  }
`;

const ErrorMessage = styled.p`
  display: flex;
  align-items: center;
  gap: 4px;
  margin: 6px 0 0;
  font-size: 13px;
  color: #ff422e;
`;

const TextLink = styled.span`
  color: #00a0f1;
  font-size: 14px;
  text-decoration: underline;
  cursor: pointer;
`;

const OutlineButton = styled.button`
  color: #4e5054;
  background-color: #fff;
  border: 1px solid #dcdde2;
  border-radius: 3px;
  padding: 7px 16px;
  font-size: 14px;
  line-height: 20px;
  display: inline-block;
  cursor: pointer;

  &:hover {
    border-color: #4e5054;
  }
`;

const PopupOverlay = styled.div`
  background-color: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 0;
  border-radius: 8px;
`;

const PopupBox = styled.div`
  width: 400px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
  overflow: hidden;
`;

const PopupHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
`;

const PopupTitle = styled.h3`
  text-align: left;
  padding: 35px 30px 9px;
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  color: #19191a;
`;

const PopupCloseBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #aaaaaa;
  font-size: 20px;
  padding: 35px 30px 9px;
  line-height: 1;
  flex-shrink: 0;

  &:hover {
    color: #555555;
  }
`;

const PopupBody = styled.div`
  padding: 16px 30px 28px;
`;

const PopupDivider = styled.hr`
  border: none;
  border-top: 1px solid #eeeeee;
  margin: 0;
`;

const PopupFooter = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  padding: 20px 30px;
`;

const WidePopupBox = styled.div`
  width: 620px;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.18);
  overflow: hidden;
`;

const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  border-top: 1px solid #dcdde2;
  border-left: 1px solid #dcdde2;
  border-right: 1px solid #dcdde2;
`;

const Th = styled.th`
  color: #4e5054;
  background-color: #f9f9fb;
  padding: 12px 12px 11px;
  font-size: 14px;
  font-weight: 400;
  text-align: center;
  border-bottom: 1px solid #dcdde2;
  border-right: 1px solid #dcdde2;
  position: relative;

  &:first-child {
    width: 1px;
    white-space: nowrap;
  }

  &:last-child {
    border-right: none;
  }
`;

const ResizerHandle = styled.div`
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  width: 4px;
  cursor: col-resize;
  user-select: none;
  z-index: 1;

  &:hover, &.resizing {
    background: rgba(85, 68, 186, 0.35);
  }
`;

const Td = styled.td`
  color: #4e5054;
  background-color: #ffffff;
  padding: 5px 12px;
  font-size: 14px;
  font-weight: 400;
  text-align: left;
  border-bottom: 1px solid #dcdde2;
  border-right: 1px solid #dcdde2;

  &:first-child {
    text-align: center;
    white-space: nowrap;
  }

  &:last-child {
    border-right: none;
  }
`;

const TableSelectBtn = styled.button`
  color: #6a55e8;
  background-color: #fff;
  border: 1px solid #6a55e8;
  border-radius: 3px;
  padding: 4px 12px;
  font-size: 14px;
  cursor: pointer;
`;

const ResultTableBody = styled.div`
  height: 313px;
  border-left: 1px solid #dcdde2;
  border-right: 1px solid #dcdde2;
  border-bottom: 1px solid #dcdde2;
  overflow-y: auto;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const RequiredDot = styled.span`
  background-color: #ff422e;
  border-radius: 50%;
  width: 6px;
  height: 6px;
  margin-left: 8px;
  display: inline-block;
  position: relative;
  top: -3px;
`;

const TabGroup = styled.div`
  display: flex;
  border-bottom: 1px solid #19191a;
  margin-top: 20px;
`;

const TabButton = styled.button`
  ${({ $fixedWidth }) => $fixedWidth ? 'width: 260px;' : 'flex: 1;'}
  padding: 18px 0;
  font-size: 16px;
  line-height: 22px;
  box-sizing: border-box;
  cursor: pointer;
  appearance: none;
  text-align: center;
  position: relative;
  background-color: ${({ $active }) => ($active ? '#ffffff' : '#f5f5f5')};
  color: ${({ $active }) => ($active ? '#19191a' : '#6d6f76')};
  font-weight: ${({ $active }) => ($active ? '700' : '400')};
  border-top: ${({ $active }) => ($active ? '1px solid #19191a' : '1px solid #dcdde2')};
  border-right: ${({ $active }) => ($active ? '1px solid #19191a' : '1px solid #dcdde2')};
  border-left: ${({ $active }) => ($active ? '1px solid #19191a' : '1px solid #dcdde2')};
  border-bottom: ${({ $active }) => ($active ? '1px solid #ffffff' : 'none')};
  margin-bottom: ${({ $active }) => ($active ? '-1px' : '0')};
  z-index: ${({ $active }) => ($active ? 1 : 0)};

  &:not(:first-child) {
    border-left: ${({ $active }) => ($active ? '1px solid #19191a' : 'none')};
    margin-left: ${({ $active }) => ($active ? '-1px' : '0')};
  }
`;

const QuickSearchNumber = styled.span`
  color: #19191a;
  font-size: 22px;
  line-height: 33px;
`;

const QuickSearchBar = styled.div`
  display: flex;
  background-color: #ffffff;
  border: 1px solid #dddddd;
  border-radius: 4px;
  margin-bottom: 8px;
`;

const QuickSearchItem = styled.div`
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;

  &:hover ${QuickSearchNumber} {
    text-decoration: underline;
  }
`;

const QuickSearchLabel = styled.div`
  font-size: 14px;
  color: ${({ $color }) => $color ?? '#333333'};
`;

const QuickSearchCountRow = styled.div`
  display: flex;
  align-items: baseline;
  margin-top: 2px;
`;

const QuickSearchUnit = styled.span`
  color: #6d6f76;
  margin-left: 4px;
  font-size: 14px;
  line-height: 20px;
`;

const SearchPanelBox = styled.div`
  background-color: #fafafa;
  border: 1px solid #dddddd;
  border-radius: 4px;
  margin-top: 16px;
  width: 100%;
  min-width: 1138px;
`;

const PeriodShortcutBtn = styled.button`
  position: relative;
  height: 36px;
  padding: 0 12px;
  font-size: 14px;
  cursor: pointer;
  border: 1px solid ${({ $active }) => ($active ? '#6a55e8' : '#cccccc')};
  border-radius: 0;
  background-color: #ffffff;
  color: #4e5054;
  transition: border-color 0.15s;
  z-index: ${({ $active }) => ($active ? 1 : 0)};

  &:first-child {
    border-radius: 4px 0 0 4px;
  }

  &:last-child {
    border-radius: 0 4px 4px 0;
  }

  &:not(:first-child) {
    border-left: ${({ $active }) => ($active ? '1px solid #6a55e8' : 'none')};
  }
`;

const SearchTextarea = styled.textarea`
  flex: 1;
  height: 64px;
  padding: 10px 12px;
  font-size: 14px;
  color: #4e5054;
  border: 1px solid #cccccc;
  border-radius: 4px;
  resize: vertical;
  outline: none;
  font-family: inherit;
  box-sizing: border-box;

  &:focus {
    border-color: #5544ba;
  }

  &:disabled {
    background-color: #f1f1f3;
    border-color: #dcdde2;
    cursor: not-allowed;
  }
`;

const SearchPanelFooter = styled.div`
  background-color: #ffffff;
  padding: 16px 20px;
  display: flex;
  align-items: center;
`;

const SALES_STATUS_OPTS = [
  { label: '전체', value: 'all' },
  { label: '승인대기', value: 'pending_approval' },
  { label: '승인거부', value: 'rejected' },
  { label: '판매대기', value: 'sale_pending' },
  { label: '판매중', value: 'on_sale' },
  { label: '판매중(품절)', value: 'out_of_stock' },
  { label: '판매중지(판매자)', value: 'suspended_seller' },
  { label: '판매중지(Qoo10)', value: 'suspended_qoo10' },
  { label: '판매제한(Qoo10)', value: 'restricted_qoo10' },
  { label: '판매종료', value: 'ended' },
];
const SALES_STATUS_SUB_VALS = SALES_STATUS_OPTS.filter((o) => o.value !== 'all').map((o) => o.value);
const SALES_STATUS_ALL_VALS = ['all', ...SALES_STATUS_SUB_VALS];

const PERIOD_SHORTCUTS = ['어제', '오늘', '1주일전', '1개월전', '3개월전', '6개월전'];

const CalendarIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ExcelIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none">
    <rect x="1" y="1" width="22" height="22" rx="3" fill="#217346" />
    <path d="M7 7l3.5 5L7 17h2.8l2.2-3.3L14.2 17H17l-3.5-5L17 7h-2.8L12 10.3 9.8 7H7z" fill="white" />
  </svg>
);

const RefreshIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10" />
    <polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </svg>
);

const UploadIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6a55e8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

function App() {
  const [tabValue, setTabValue] = useState('upload');
  const [tabValue2, setTabValue2] = useState('upload');
  const [kandashuValue, setKandashuValue] = useState('on');
  const [logisticsValue, setLogisticsValue] = useState('exmate');
  const [branchValue, setBranchValue] = useState('cheongna');
  const [checkboxValue, setCheckboxValue] = useState([]);
  const [logisticsValue2, setLogisticsValue2] = useState('exmate');
  const [logisticsValue3, setLogisticsValue3] = useState('선택 안 함');
  const [validSelectValue, setValidSelectValue] = useState('선택 안 함');

  // 검색결과 테이블 컬럼 헤더
  const RESULT_COL_HEADERS = ['컬럼명2', '컬럼명3', '컬럼명4', '컬럼명5', '컬럼명6', '컬럼명7', '컬럼명8'];

  // 검색결과 테이블 컬럼 너비 상태 (체크박스 컬럼 + 7개 데이터 컬럼)
  const [colWidths, setColWidths] = useState([40, 120, 120, 120, 120, 120, 120, 120]);
  const resizingRef = useRef(null);

  const handleResizeStart = (e, colIdx) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = colWidths[colIdx];

    const handleMouseMove = (moveE) => {
      const delta = moveE.clientX - startX;
      const newWidth = Math.max(40, startWidth + delta);
      setColWidths((prev) => {
        const next = [...prev];
        next[colIdx] = newWidth;
        return next;
      });
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      resizingRef.current = null;
    };

    resizingRef.current = colIdx;
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // 검색결과 테이블 체크박스 상태
  const RESULT_ROWS = [1, 2, 3, 4, 5];
  const [selectedRows, setSelectedRows] = useState([]);
  const allChecked = RESULT_ROWS.length > 0 && selectedRows.length === RESULT_ROWS.length;
  const someChecked = selectedRows.length > 0 && !allChecked;
  const handleSelectAll = (e) => {
    setSelectedRows(e.target.checked ? RESULT_ROWS.map((_, i) => i) : []);
  };
  const handleRowCheck = (i, checked) => {
    setSelectedRows((prev) => checked ? [...prev, i] : prev.filter((r) => r !== i));
  };

  const [typeValue, setTypeValue] = useState('type1');

  // 검색 패널 상태
  const [categoryMain, setCategoryMain] = useState('');
  const [categoryMid, setCategoryMid] = useState('');
  const [categorySub, setCategorySub] = useState('');
  const [salesStatus, setSalesStatus] = useState([]);
  const [searchCondition, setSearchCondition] = useState('선택 안 함');
  const [searchText, setSearchText] = useState('');
  const [periodCondition, setPeriodCondition] = useState('최종수정일');
  const [periodShortcut, setPeriodShortcut] = useState('3개월전');
  const [startDate, setStartDate] = useState('2025/12/06');
  const [endDate, setEndDate] = useState('2026/03/06');

  const handleSalesStatusChange = (next) => {
    const prevHasAll = salesStatus.includes('all');
    const nextHasAll = next.includes('all');
    if (!prevHasAll && nextHasAll) {
      setSalesStatus(SALES_STATUS_ALL_VALS);
    } else if (prevHasAll && !nextHasAll) {
      setSalesStatus([]);
    } else {
      const subChecked = next.filter((v) => v !== 'all');
      if (subChecked.length === SALES_STATUS_SUB_VALS.length) {
        setSalesStatus(SALES_STATUS_ALL_VALS);
      } else {
        setSalesStatus(subChecked);
      }
    }
  };

  const handleSearchReset = () => {
    setCategoryMain('');
    setCategoryMid('');
    setCategorySub('');
    setSalesStatus([]);
    setSearchCondition('선택 안 함');
    setSearchText('');
    setPeriodCondition('최종수정일');
    setPeriodShortcut('3개월전');
    setStartDate('2025/12/06');
    setEndDate('2026/03/06');
  };

  return (
    <Page>
      <h1 style={{ fontSize: '20px', marginBottom: '32px' }}>UI System</h1>

      <Section>
        <SectionTitle>기본 버튼</SectionTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <BasicButton>기본버튼</BasicButton>
          <AccentButton style={{ marginLeft: 0 }}>강조버튼</AccentButton>
          <AccentButtonFilled style={{ marginLeft: 0 }}>강조버튼</AccentButtonFilled>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <OutlineButton>버튼명</OutlineButton>
          <LinkButton>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            링크 버튼명
          </LinkButton>
          <DownloadButton>
            {ExcelIcon}
            다운로드 버튼명
          </DownloadButton>
          <RefreshButton>
            {RefreshIcon}
            새로고침
          </RefreshButton>
          <UploadButton>
            {UploadIcon}
            업로드
          </UploadButton>
        </div>
        <TabGroup>
          <TabButton $active={tabValue === 'upload'} onClick={() => setTabValue('upload')}>첫 번째 탭</TabButton>
          <TabButton $active={tabValue === 'list'} onClick={() => setTabValue('list')}>두 번째 탭</TabButton>
        </TabGroup>
        <TabGroup style={{ marginTop: '20px' }}>
          <TabButton $fixedWidth $active={tabValue2 === 'upload'} onClick={() => setTabValue2('upload')}>첫 번째 탭</TabButton>
          <TabButton $fixedWidth $active={tabValue2 === 'list'} onClick={() => setTabValue2('list')}>두 번째 탭</TabButton>
        </TabGroup>
      </Section>

      <Section>
        <SectionTitle>검색 패널</SectionTitle>
        {/* 퀵 검색 */}
        <QuickSearchBar>
          <QuickSearchItem>
            <QuickSearchLabel>전체</QuickSearchLabel>
            <QuickSearchCountRow>
              <QuickSearchNumber>8,124</QuickSearchNumber>
              <QuickSearchUnit>건</QuickSearchUnit>
            </QuickSearchCountRow>
          </QuickSearchItem>
          <QuickSearchItem>
            <QuickSearchLabel $color="#00a0f1">판매중</QuickSearchLabel>
            <QuickSearchCountRow>
              <QuickSearchNumber>0</QuickSearchNumber>
              <QuickSearchUnit>건</QuickSearchUnit>
            </QuickSearchCountRow>
          </QuickSearchItem>
          <QuickSearchItem>
            <QuickSearchLabel $color="#ff422e">품절</QuickSearchLabel>
            <QuickSearchCountRow>
              <QuickSearchNumber>56</QuickSearchNumber>
              <QuickSearchUnit>건</QuickSearchUnit>
            </QuickSearchCountRow>
          </QuickSearchItem>
          <QuickSearchItem>
            <QuickSearchLabel>판매중지</QuickSearchLabel>
            <QuickSearchCountRow>
              <QuickSearchNumber>7,925</QuickSearchNumber>
              <QuickSearchUnit>건</QuickSearchUnit>
            </QuickSearchCountRow>
          </QuickSearchItem>
        </QuickSearchBar>
        <SearchPanelBox>
          {/* 유형선택 */}
          <FormRow label="유형선택">
            <ToggleButtonGroup
              options={[
                { label: '유형1', value: 'type1' },
                { label: '유형2', value: 'type2' },
                { label: '유형3', value: 'type3' },
              ]}
              value={typeValue}
              onChange={setTypeValue}
              buttonWidth={140}
              buttonHeight={36}
            />
          </FormRow>
          <Divider />
          {/* 카테고리 */}
          <FormRow label="카테고리">
            <div style={{ display: 'flex', gap: '8px' }}>
              <Select
                options={[{ label: '대분류 선택', value: '' }, { label: '패션의류', value: 'fashion' }, { label: '식품', value: 'food' }]}
                value={categoryMain}
                onChange={(e) => { setCategoryMain(e.target.value); setCategoryMid(''); setCategorySub(''); }}
              />
              <Select
                options={[{ label: '중분류 선택', value: '' }, { label: '남성의류', value: 'men' }, { label: '여성의류', value: 'women' }]}
                value={categoryMid}
                onChange={(e) => { setCategoryMid(e.target.value); setCategorySub(''); }}
                disabled={!categoryMain}
              />
              <Select
                options={[{ label: '소분류 선택', value: '' }, { label: '티셔츠', value: 'tshirt' }, { label: '바지', value: 'pants' }]}
                value={categorySub}
                onChange={(e) => setCategorySub(e.target.value)}
                disabled={!categoryMid}
              />
            </div>
          </FormRow>
          <Divider />
          {/* 판매상태 */}
          <FormRow label="판매상태">
            <CheckboxGroup
              options={SALES_STATUS_OPTS}
              value={salesStatus}
              onChange={handleSalesStatusChange}
            />
          </FormRow>
          <Divider />
          {/* 검색어 */}
          <FormRow label="검색어">
            <div style={{ display: 'flex', gap: '8px', width: '100%', alignItems: 'flex-start' }}>
              <Select
                options={[
                  { label: '선택 안 함', value: '선택 안 함' },
                  { label: '상품코드', value: '상품코드' },
                  { label: '상품명', value: '상품명' },
                  { label: '판매자 상품코드', value: '판매자 상품코드' },
                ]}
                value={searchCondition}
                onChange={(e) => setSearchCondition(e.target.value)}
              />
              <SearchTextarea
                placeholder="검색조건을 선택한 후 입력해 주세요."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                disabled={searchCondition === '선택 안 함'}
              />
            </div>
          </FormRow>
          <Divider />
          {/* 기간 */}
          <FormRow label="기간">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Select
                  options={[
                    { label: '최종수정일', value: '최종수정일' },
                    { label: '등록일', value: '등록일' },
                    { label: '판매시작일', value: '판매시작일' },
                    { label: '판매종료일', value: '판매종료일' },
                  ]}
                  value={periodCondition}
                  onChange={(e) => setPeriodCondition(e.target.value)}
                />
                <div style={{ display: 'inline-flex' }}>
                  {PERIOD_SHORTCUTS.map((label) => (
                    <PeriodShortcutBtn
                      key={label}
                      $active={periodShortcut === label}
                      onClick={() => setPeriodShortcut(label)}
                    >
                      {label}
                    </PeriodShortcutBtn>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <InputGroup
                  unit={CalendarIcon}
                  placeholder="YYYY/MM/DD"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  style={{ width: '170px' }}
                />
                <span style={{ color: '#4e5054' }}>~</span>
                <InputGroup
                  unit={CalendarIcon}
                  placeholder="YYYY/MM/DD"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  style={{ width: '170px' }}
                />
              </div>
            </div>
          </FormRow>
          {/* 하단 버튼 */}
          <SearchPanelFooter>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BasicButton onClick={handleSearchReset}>초기화</BasicButton>
              <AccentButtonFilled style={{ marginLeft: 0 }}>검색</AccentButtonFilled>
            </div>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
              <OutlineButton>할인조건 열기</OutlineButton>
            </div>
          </SearchPanelFooter>
        </SearchPanelBox>
      </Section>

      <Section>
        <SectionTitle>설정 패널</SectionTitle>
        <SettingsPanel title="입력폼 그룹 - 기본형">
          <FormRow label="택1버튼">
            <ToggleButtonGroup
              options={[
                { label: '설정', value: 'on' },
                { label: '설정안함', value: 'off' },
              ]}
              value={kandashuValue}
              onChange={setKandashuValue}
            />
          </FormRow>
          <Divider />
          <FormRow label="셀렉트박스">
            <Select
              options={[{ label: '선택 안 함', value: '선택 안 함' }]}
              value={logisticsValue}
              onChange={(e) => setLogisticsValue(e.target.value)}
            />
          </FormRow>
          <Divider />
          <FormRow label="라디오버튼">
            <RadioGroup
              options={[
                { label: '선택사항1', value: 'cheongna' },
                { label: '선택사항2', value: 'japan' },
              ]}
              value={branchValue}
              onChange={setBranchValue}
            />
          </FormRow>
          <Divider />
          <FormRow label="체크박스">
            <CheckboxGroup
              options={[
                { label: '선택사항1', value: 'option1' },
                { label: '선택사항2', value: 'option2' },
              ]}
              value={checkboxValue}
              onChange={setCheckboxValue}
            />
          </FormRow>
          <Divider />
          <FormRow label="입력란 (제한글자수 있음)">
            <FormField
              maxLength={50}
              placeholder="OOO을 입력해 주세요."
              style={{ maxWidth: '500px' }}
            />
          </FormRow>
          <Divider />
          <FormRow label="입력란 (제한글자수 없음)">
            <FormField
              placeholder="OOO을 입력해 주세요."
              style={{ maxWidth: '500px' }}
            />
          </FormRow>
          <Divider />
          <FormRow label="비활성 입력란">
            <Input disabled placeholder="비활성 입력란입니다." />
          </FormRow>
          <Divider />
          <FormRow label="가격 입력란">
            <InputGroup unit="円" placeholder="최대 999,999,999" style={{ width: '213px' }} />
          </FormRow>
          <Divider />
          <FormRow label="개수 입력란">
            <InputGroup unit="개" placeholder="최대 999,999,999" style={{ width: '213px' }} />
          </FormRow>
          <Divider />
          <FormRow label="버튼">
            <div style={{ display: 'flex', gap: '8px' }}>
              <OutlineButton>버튼명</OutlineButton>
              <LinkButton>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                링크 버튼명
              </LinkButton>
              <DownloadButton>
                {ExcelIcon}
                다운로드 버튼명
              </DownloadButton>
              <RefreshButton>
                {RefreshIcon}
                새로고침
              </RefreshButton>
            </div>
          </FormRow>
          <Divider />
          <FormRow label="이미지첨부">
            <ImageUploadBox>이미지첨부</ImageUploadBox>
          </FormRow>
          <Divider />
          <FormRow label="텍스트 링크">
            <TextLink>링크</TextLink>
          </FormRow>
          <Divider />
          <FormRow label="표">
            <div style={{ overflowX: 'auto' }}>
              <DataTable>
                <thead>
                  <tr>
                    <Th>선택</Th>
                    <Th>컬럼명1</Th>
                    <Th>컬럼명2</Th>
                    <Th>컬럼명3</Th>
                    <Th>컬럼명4</Th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4].map((_, i) => (
                    <tr key={i}>
                      <Td><TableSelectBtn>선택</TableSelectBtn></Td>
                      <Td>1</Td>
                      <Td>2</Td>
                      <Td>3</Td>
                      <Td>4</Td>
                    </tr>
                  ))}
                </tbody>
              </DataTable>
            </div>
          </FormRow>
          <InfoText style={{ marginLeft: '190px' }}>
            주요 안내 문구는 핑크색으로 작성합니다.<br />
            주요 안내 문구는 핑크색으로 작성합니다.
          </InfoText>
        </SettingsPanel>
        <SettingsPanel title="입력폼 그룹 - 보조 텍스트">
          <FormRow label="셀렉트박스">
            <div style={{ display: 'flex', gap: '8px' }}>
              <div>
                <SelectLabel>셀렉트박스 위 텍스트</SelectLabel>
                <Select
                  options={[{ label: '선택 안 함', value: 'exmate' }]}
                  value={logisticsValue}
                  onChange={(e) => setLogisticsValue(e.target.value)}
                />
              </div>
              <div>
                <SelectLabel>셀렉트박스 위 텍스트</SelectLabel>
                <Select
                  options={[{ label: '선택', value: 'exmate' }]}
                  value={logisticsValue2}
                  onChange={(e) => setLogisticsValue2(e.target.value)}
                />
              </div>
            </div>
          </FormRow>
          <Divider />
          <FormRow label="입력란 (제한글자수 없음)">
            <div style={{ display: 'flex', gap: '8px' }}>
              <div>
                <SelectLabel>인풋박스 위 텍스트</SelectLabel>
                <FormField
                  placeholder="OOO을 입력해 주세요."
                  style={{ width: '200px' }}
                />
              </div>
              <div>
                <SelectLabel>인풋박스 위 텍스트</SelectLabel>
                <FormField
                  placeholder="OOO을 입력해 주세요."
                  style={{ width: '200px' }}
                />
              </div>
            </div>
          </FormRow>
          <Divider />
          <FormRow label="버튼">
            <div style={{ display: 'flex', gap: '8px' }}>
              <div>
                <SelectLabel>버튼명 위 텍스트</SelectLabel>
                <OutlineButton>버튼명</OutlineButton>
              </div>
              <div>
                <SelectLabel>링크버튼명 위 텍스트</SelectLabel>
                <LinkButton>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                링크 버튼명
              </LinkButton>
              </div>
              <div>
                <SelectLabel>다운로드버튼명 위 텍스트</SelectLabel>
                <DownloadButton>
                  {ExcelIcon}
                  다운로드 버튼명
                </DownloadButton>
              </div>
              <div>
                <SelectLabel>새로고침버튼명 위 텍스트</SelectLabel>
                <RefreshButton>
                  {RefreshIcon}
                  새로고침
                </RefreshButton>
              </div>
            </div>
          </FormRow>
          <Divider />
          <FormRow label="캘린더">
            <div>
              <SelectLabel>캘린더 위 텍스트</SelectLabel>
              <InputGroup unit={CalendarIcon} placeholder="YYYY/MM/DD hh:mm" style={{ width: '170px' }} />
            </div>
          </FormRow>
        </SettingsPanel>
        <SettingsPanel title="입력폼 그룹 - 유효성 체크">
          <FormRow label="셀렉트박스">
            <div>
              <Select
                $error
                options={[{ label: '선택 안 함', value: '선택 안 함' }]}
                value={validSelectValue}
                onChange={(e) => setValidSelectValue(e.target.value)}
              />
              <ErrorMessage>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff422e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                셀렉트박스를 선택해 주세요.
              </ErrorMessage>
            </div>
          </FormRow>
          <Divider />
          <FormRow label="가격 입력란">
            <div>
              <InputGroup $error unit="円" placeholder="최대 999,999,999" style={{ width: '213px' }} />
              <ErrorMessage>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff422e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                가격을 입력해 주세요.
              </ErrorMessage>
            </div>
          </FormRow>
        </SettingsPanel>
      </Section>

      <Section>
        <SectionTitle>필수입력 표시</SectionTitle>
        <SettingsPanel title={<>판매정보 <RequiredDot /></>}>
          <FormRow label={<>판매기간 <RequiredDot /></>}>
            <InputGroup unit={CalendarIcon} placeholder="YYYY/MM/DD hh:mm" style={{ width: '170px' }} />
          </FormRow>
          <Divider />
          <FormRow label={<>판매가격 (円) <RequiredDot /></>}>
            <InputGroup unit="円" placeholder="최대 999,999,999" style={{ width: '213px' }} />
          </FormRow>
          <Divider />
          <FormRow label="참고가격 (円)">
            <InputGroup unit="円" placeholder="최대 999,999,999" style={{ width: '213px' }} />
          </FormRow>
          <Divider />
          <FormRow label={<>재고수량 <RequiredDot /></>}>
            <InputGroup unit="개" placeholder="최대 999,999,999" style={{ width: '213px' }} />
          </FormRow>
        </SettingsPanel>
      </Section>

      <Section>
        <SectionTitle>레이어 팝업</SectionTitle>
        <PopupOverlay>
        <PopupBox>
          <PopupHeader>
            <PopupTitle>팝업 타이틀</PopupTitle>
            <PopupCloseBtn>✕</PopupCloseBtn>
          </PopupHeader>
          <PopupBody />
          <PopupFooter>
            <BasicButton>취소</BasicButton>
            <AccentButtonFilled style={{ marginLeft: 0 }}>확인</AccentButtonFilled>
          </PopupFooter>
        </PopupBox>
        </PopupOverlay>
      </Section>

      <Section>
        <SectionTitle>표</SectionTitle>
        <DataTable>
          <thead>
            <tr>
              <Th>선택</Th>
              <Th>컬럼명1</Th>
              <Th>컬럼명2</Th>
              <Th>컬럼명3</Th>
              <Th>컬럼명4</Th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4].map((_, i) => (
              <tr key={i}>
                <Td><TableSelectBtn>선택</TableSelectBtn></Td>
                <Td>1</Td>
                <Td>2</Td>
                <Td>3</Td>
                <Td>4</Td>
              </tr>
            ))}
          </tbody>
        </DataTable>
      </Section>

      <Section>
        <SectionTitle>검색결과 테이블</SectionTitle>
        <div style={{ height: '313px', border: '1px solid #dcdde2', overflowX: 'auto', overflowY: 'auto' }}>
          <DataTable style={{
            borderTop: 'none', borderLeft: 'none', borderRight: 'none',
            tableLayout: 'fixed',
            width: `${colWidths.reduce((a, b) => a + b, 0)}px`,
            minWidth: '100%',
          }}>
            <colgroup>
              {colWidths.map((w, i) => <col key={i} style={{ width: `${w}px` }} />)}
            </colgroup>
            <thead style={{ position: 'sticky', top: 0, zIndex: 1 }}>
              <tr>
                <Th>
                  <input
                    type="checkbox"
                    checked={allChecked}
                    ref={(el) => { if (el) el.indeterminate = someChecked; }}
                    onChange={handleSelectAll}
                  />
                  <ResizerHandle onMouseDown={(e) => handleResizeStart(e, 0)} />
                </Th>
                {RESULT_COL_HEADERS.map((header, i) => (
                  <Th key={i}>
                    {header}
                    <ResizerHandle onMouseDown={(e) => handleResizeStart(e, i + 1)} />
                  </Th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RESULT_ROWS.map((_, i) => (
                <tr key={i}>
                  <Td>
                    <input
                      type="checkbox"
                      checked={selectedRows.includes(i)}
                      onChange={(e) => handleRowCheck(i, e.target.checked)}
                    />
                  </Td>
                  {RESULT_COL_HEADERS.map((__, j) => (
                    <Td key={j}>데이터{i + 1}</Td>
                  ))}
                </tr>
              ))}
            </tbody>
          </DataTable>
        </div>
        <div style={{ overflowX: 'auto', marginTop: '40px' }}>
          <DataTable style={{
            tableLayout: 'fixed',
            width: `${colWidths.reduce((a, b) => a + b, 0)}px`,
            minWidth: '100%',
          }}>
            <colgroup>
              {colWidths.map((w, i) => <col key={i} style={{ width: `${w}px` }} />)}
            </colgroup>
            <thead>
              <tr>
                <Th>
                  <input type="checkbox" disabled />
                  <ResizerHandle onMouseDown={(e) => handleResizeStart(e, 0)} />
                </Th>
                {RESULT_COL_HEADERS.map((header, i) => (
                  <Th key={i}>
                    {header}
                    <ResizerHandle onMouseDown={(e) => handleResizeStart(e, i + 1)} />
                  </Th>
                ))}
              </tr>
            </thead>
          </DataTable>
          <ResultTableBody style={{ minWidth: `${colWidths.reduce((a, b) => a + b, 0)}px` }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#cccccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span style={{ fontSize: '14px', color: '#aaaaaa', marginTop: '8px' }}>검색결과가 없습니다.</span>
            </div>
          </ResultTableBody>
        </div>
      </Section>
    </Page>
  );
}

export default App;
