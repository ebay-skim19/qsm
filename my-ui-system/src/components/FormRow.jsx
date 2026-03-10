import styled from 'styled-components';
import theme from '../styles/theme';

const Row = styled.div`
  display: flex;
  align-items: center;
  padding: 16px 20px;
`;

const Label = styled.span`
  float: left;
  color: #19191a;
  flex-wrap: wrap;
  flex: none;
  align-self: flex-start;
  align-items: center;
  width: 170px;
  height: 40px;
  margin-bottom: 0;
  padding-top: 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  display: flex;
`;

const Control = styled.div`
  flex: 1;
`;

function FormRow({ label, children }) {
  return (
    <Row>
      {label && <Label>{label}</Label>}
      <Control>{children}</Control>
    </Row>
  );
}

export default FormRow;
