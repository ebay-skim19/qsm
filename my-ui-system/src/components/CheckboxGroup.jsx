import styled from 'styled-components';
import theme from '../styles/theme';

const Group = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
`;

const CheckboxItem = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

const CheckboxBox = styled.span`
  width: 17px;
  height: 17px;
  border-radius: 3px;
  border: 2px solid ${({ $checked }) => ($checked ? theme.colors.primary : '#cccccc')};
  background: ${({ $checked }) => ($checked ? theme.colors.primary : '#ffffff')};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.15s, background 0.15s;

  &::after {
    content: '';
    display: ${({ $checked }) => ($checked ? 'block' : 'none')};
    width: 4px;
    height: 8px;
    border: 2px solid #ffffff;
    border-top: none;
    border-left: none;
    transform: rotate(45deg) translate(-1px, -1px);
  }
`;

const CheckboxLabel = styled.span`
  font-size: ${theme.baseFontSize};
  color: ${theme.colors.text};
  white-space: nowrap;
`;

function CheckboxGroup({ options, value = [], onChange }) {
  const toggle = (val) => {
    const next = value.includes(val)
      ? value.filter((v) => v !== val)
      : [...value, val];
    onChange(next);
  };

  return (
    <Group>
      {options.map((opt) => (
        <CheckboxItem key={opt.value} onClick={() => toggle(opt.value)}>
          <CheckboxBox $checked={value.includes(opt.value)} />
          <CheckboxLabel>{opt.label}</CheckboxLabel>
        </CheckboxItem>
      ))}
    </Group>
  );
}

export default CheckboxGroup;
