import styled, { css } from 'styled-components';
import theme from '../styles/theme';

const primaryStyle = css`
  background-color: ${theme.colors.primary};
  color: #ffffff;
  border: 1px solid ${theme.colors.primary};

  &:hover {
    background-color: #4433a8;
    border-color: #4433a8;
  }
`;

const secondaryStyle = css`
  background-color: #ffffff;
  color: ${theme.colors.primary};
  border: 1px solid ${theme.colors.border};

  &:hover {
    border-color: ${theme.colors.primary};
  }
`;

const StyledButton = styled.button`
  height: 36px;
  padding: 7px 10px;
  font-size: ${theme.baseFontSize};
  border-radius: ${theme.borderRadius};
  cursor: pointer;
  font-weight: 500;
  line-height: 1;
  transition: background-color 0.15s, border-color 0.15s;

  ${({ variant }) => variant === 'secondary' ? secondaryStyle : primaryStyle}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

function Button({ variant = 'primary', children, ...props }) {
  return (
    <StyledButton variant={variant} {...props}>
      {children}
    </StyledButton>
  );
}

export default Button;
