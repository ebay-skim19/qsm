import styled from 'styled-components';
import theme from '../styles/theme';

const StyledInput = styled.input`
  height: 40px;
  padding: 10px 12px;
  font-size: ${theme.baseFontSize};
  color: ${theme.colors.text};
  border: 1px solid ${({ $error }) => ($error ? '#ff422e' : '#CCCCCC')};
  border-radius: ${theme.borderRadius};
  background-color: ${({ $error }) => ($error ? 'rgba(255, 66, 46, .06)' : '#ffffff')};
  outline: none;
  width: 100%;
  box-sizing: border-box;
  transition: border-color 0.15s;

  &:focus {
    border-color: ${({ $error }) => ($error ? '#ff422e' : theme.colors.primary)};
  }

  &::placeholder {
    color: #aaaaaa;
  }

  &:disabled {
    background-color: #f1f1f3;
    border: 1px solid #dcdde2;
    padding: 8px 15px;
    font-size: 14px;
    cursor: not-allowed;
  }
`;

function Input({ ...props }) {
  return <StyledInput {...props} />;
}

export default Input;
