import { useState } from 'react';
import styled from 'styled-components';
import FormField from './components/FormField';
import Divider from './components/Divider';
import FormRow from './components/FormRow';
import ToggleButtonGroup from './components/ToggleButtonGroup';
import SettingsPanel, { InfoText } from './components/SettingsPanel';
import InputGroup from './components/InputGroup';
import theme from './styles/theme';

const Page = styled.div`
  max-width: 700px;
  margin: 60px 0;
  padding: 0 24px;
  font-family: sans-serif;
  font-size: ${theme.baseFontSize};
  color: ${theme.colors.text};
`;

const Section = styled.section`
  margin-bottom: 40px;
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

const DataTable = styled.table`
  width: 100%;
  table-layout: fixed;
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
  white-space: nowrap;
  border-bottom: 1px solid #dcdde2;
  border-right: 1px solid #dcdde2;

  &:last-child {
    border-right: none;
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

function GIFT() {
  const [statusValue, setStatusValue] = useState('active');

  return (
    <Page>
      <h1 style={{ fontSize: '20px', marginBottom: '32px' }}>사은품 등록</h1>

      <Section>
        <SettingsPanel title="사은품 정보">
          <FormRow label={<>사은품명 <RequiredDot /></>}>
            <FormField maxLength={100} placeholder="사은품명을 입력해 주세요." style={{ maxWidth: '500px' }} />
          </FormRow>
          <Divider />
          <FormRow label={<>사은품 관리코드 <RequiredDot /></>}>
            <FormField maxLength={100} placeholder="사은품 관리코드를 입력해 주세요." style={{ maxWidth: '500px' }} />
          </FormRow>
          <Divider />
          <FormRow label={<>재고수량 <RequiredDot /></>}>
            <InputGroup unit="개" placeholder="최대 999,999,999" style={{ width: '213px' }} />
          </FormRow>
          <Divider />
          <FormRow label={<>사은품 이미지 <RequiredDot /></>}>
            <ImageUploadBox>이미지첨부</ImageUploadBox>
            <InfoText>
              [권장 이미지] 사이즈: 800x800px / 최소 400x400px / 형식: JPG, PNG, GIF (GIF: 정지된 이미지로 노출됨)
            </InfoText>
          </FormRow>
          <Divider />
          <FormRow label={<>사은품 설명 <RequiredDot /></>}>
            {/* 에디터 자리 예약 */}
          </FormRow>
        </SettingsPanel>
      </Section>

      <Section>
        <SettingsPanel title="사은품 상태">
          <FormRow label={<>사용 상태 <RequiredDot /></>}>
            <ToggleButtonGroup
              options={[
                { label: '사용 중', value: 'active' },
                { label: '사용 중지', value: 'inactive' },
              ]}
              value={statusValue}
              onChange={setStatusValue}
            />
            <InfoText>
              사용 중인 사은품에 한해 사은품 지급 이벤트 연결이 가능합니다.
            </InfoText>
          </FormRow>
          <div style={{ paddingLeft: '190px', paddingRight: '20px', overflowX: 'auto' }}>
            <div style={{ padding: '16px 20px 8px 0' }}>
              <span style={{ fontSize: '14px', color: '#19191a' }}>연결된 이벤트</span>
            </div>
            <DataTable>
              <thead>
                <tr>
                  <Th style={{ width: '110px' }}>바로가기</Th>
                  <Th style={{ width: '90px' }}>이벤트 코드</Th>
                  <Th>이벤트명</Th>
                  <Th style={{ width: '90px' }}>이벤트 상태</Th>
                  <Th style={{ width: '140px' }}>이벤트 잔여 수량</Th>
                  <Th style={{ width: '160px' }}>이벤트 기간</Th>
                  <Th>이벤트 요약</Th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <Td><TableSelectBtn>바로가기</TableSelectBtn></Td>
                  <Td>123456</Td>
                  <Td>이벤트명 하나 둘 셋</Td>
                  <Td>활성</Td>
                  <Td>123</Td>
                  <Td style={{ whiteSpace: 'nowrap' }}>2026-01-01 00:00 ~<br />2026-01-01 23:59</Td>
                  <Td>상품 A 구매 시마다 사은품 A 증정</Td>
                </tr>
              </tbody>
            </DataTable>
            <InfoText>
              사은품 정보를 수정하면 연결된 이벤트에 영향을 줄 수 있습니다.
            </InfoText>
          </div>
        </SettingsPanel>
      </Section>
    </Page>
  );
}

export default GIFT;
