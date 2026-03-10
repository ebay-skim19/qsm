import { useState } from 'react';
import styled from 'styled-components';
import theme from '../styles/theme';

const Panel = styled.div`
  background-color: #fafafa;
  border: 1px solid #dddddd;
  border-radius: 4px;
  margin-top: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.07);
  width: 100%;
  min-width: 1138px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
`;

const TitleArea = styled.div`
  display: flex;
  flex-direction: column;
`;

const MainTitle = styled.span`
  color: #19191a;
  width: 100%;
  padding: 3px 0 2px;
  font-size: 16px;
  font-weight: 700;
`;

const SubTitle = styled.span`
  font-size: 12px;
  font-weight: normal;
  color: #888888;
  margin-top: 2px;
`;

const ToggleBtn = styled.button`
  background: #ffffff;
  border: 1px solid #dddddd;
  border-radius: ${theme.borderRadius};
  width: 30.5px;
  height: 30px;
  cursor: pointer;
  color: #aaaaaa;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: 0;
  line-height: 1;

  & svg {
    display: block;
    flex-shrink: 0;
  }
`;

const Content = styled.div`
  display: ${({ $collapsed }) => ($collapsed ? 'none' : 'block')};
  padding-bottom: 16px;
`;

export const InfoText = styled.p`
  color: ${theme.colors.notice};
  font-size: 13px;
  line-height: 1.6;
  margin: 8px 20px 16px 0;
`;

function SettingsPanel({ title, subtitle, defaultExpanded = true, children }) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <Panel>
      <Header>
        <TitleArea>
          <MainTitle>{title}</MainTitle>
          {subtitle && <SubTitle>{subtitle}</SubTitle>}
        </TitleArea>
        <ToggleBtn onClick={() => setExpanded((prev) => !prev)}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transform: expanded ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.2s' }}
          >
            <path d="M3 10L8 5L13 10" />
          </svg>
        </ToggleBtn>
      </Header>
      <Content $collapsed={!expanded}>{children}</Content>
    </Panel>
  );
}

export default SettingsPanel;
