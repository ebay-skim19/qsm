import styled from 'styled-components';
import theme from '../styles/theme';

const Wrapper = styled.div`
  position: relative;
  display: inline-block;
`;

const StyledSelect = styled.select`
  height: 40px;
  padding: 0 36px 0 12px;
  font-size: ${theme.baseFontSize};
  color: ${theme.colors.text};
  border: 1px solid ${({ $error }) => ($error ? '#ff422e' : '#cccccc')};
  border-radius: ${theme.borderRadius};
  background-color: ${({ $error }) => ($error ? 'rgba(255, 66, 46, .06)' : '#ffffff')};
  appearance: none;
  cursor: pointer;
  min-width: 180px;
  outline: none;

  &:focus {
    border-color: ${({ $error }) => ($error ? '#ff422e' : '#cccccc')};
  }

  &:disabled {
    background-color: #f1f1f3;
    border-color: #dcdde2;
    cursor: not-allowed;
  }
`;

const Arrow = styled.span`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  display: flex;
  align-items: center;
`;

function Select({ options, value, onChange, $error, ...rest }) {
  return (
    <Wrapper>
      <StyledSelect value={value} onChange={onChange} $error={$error} {...rest}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </StyledSelect>
      <Arrow>
        <svg width="10" height="6" viewBox="0 0 10 6" xmlns="http://www.w3.org/2000/svg">
          <polygon points="0,0 10,0 5,6" fill="#888888" />
        </svg>
      </Arrow>
    </Wrapper>
  );
}

export default Select;
