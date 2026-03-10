import styled from 'styled-components';
import theme from '../styles/theme';

const Group = styled.div`
  display: inline-flex;
`;

const ToggleBtn = styled.button`
  width: ${({ $buttonWidth }) => $buttonWidth ? `${$buttonWidth}px` : '93px'};
  height: ${({ $buttonHeight }) => $buttonHeight ? `${$buttonHeight}px` : '36px'};
  padding: 0;
  font-size: ${theme.baseFontSize};
  cursor: pointer;
  border: 1px solid #cccccc;
  transition: background-color 0.15s, color 0.15s;
  background-color: ${({ $active }) => ($active ? theme.colors.primary : '#ffffff')};
  color: ${({ $active }) => ($active ? '#ffffff' : theme.colors.text)};
  border-color: ${({ $active }) => ($active ? theme.colors.primary : '#cccccc')};

  &:first-child {
    border-radius: 4px 0 0 4px;
  }

  &:last-child {
    border-radius: 0 4px 4px 0;
    border-left: none;
  }
`;

function ToggleButtonGroup({ options, value, onChange, buttonWidth, buttonHeight }) {
  return (
    <Group>
      {options.map((opt) => (
        <ToggleBtn
          key={opt.value}
          $active={value === opt.value}
          $buttonWidth={buttonWidth}
          $buttonHeight={buttonHeight}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </ToggleBtn>
      ))}
    </Group>
  );
}

export default ToggleButtonGroup;
