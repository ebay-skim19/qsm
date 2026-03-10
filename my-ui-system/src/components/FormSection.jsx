import styled from 'styled-components';
import theme from '../styles/theme';

const Container = styled.div`
  background-color: #fafafa;
  border: 1px solid #dddddd;
  border-radius: 4px;
  margin-top: 16px;
  padding: 21px 30px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.07);
  box-sizing: border-box;
`;

function FormSection({ children }) {
  return <Container>{children}</Container>;
}

export default FormSection;
