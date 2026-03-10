import styled from 'styled-components';
import theme from '../styles/theme';

const Group = styled.div`
  display: flex;
  gap: 20px;
`;

const RadioItem = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

const RadioCircle = styled.span`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid ${({ $checked }) => ($checked ? theme.colors.primary : '#cccccc')};
  background: ${({ $checked }) => ($checked ? theme.colors.primary : '#ffffff')};
  box-shadow: ${({ $checked }) => ($checked ? 'inset 0 0 0 3px #ffffff' : 'none')};
  flex-shrink: 0;
  transition: border-color 0.15s, background 0.15s;
`;

const RadioLabel = styled.span`
  font-size: ${theme.baseFontSize};
  color: ${theme.colors.text};
`;

function RadioGroup({ options, value, onChange }) {
  return (
    <Group>
      {options.map((opt) => (
        <RadioItem key={opt.value} onClick={() => onChange(opt.value)}>
          <RadioCircle $checked={value === opt.value} />
          <RadioLabel>{opt.label}</RadioLabel>
        </RadioItem>
      ))}
    </Group>
  );
}

export default RadioGroup;
