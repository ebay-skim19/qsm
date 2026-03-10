import styled from 'styled-components';
import Input from './Input';

const Wrapper = styled.div`
  display: flex;
  align-items: stretch;
  width: fit-content;
`;

const GroupInput = styled(Input)`
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  ${({ $error }) => $error && `
    border-color: #ff422e;
    background-color: rgba(255, 66, 46, .06);
  `}
`;

const Unit = styled.span`
  vertical-align: top;
  box-sizing: border-box;
  color: #4d5159;
  text-align: center;
  white-space: nowrap;
  background-color: #ffffff;
  border: 1px solid #cccccc;
  border-left: 0;
  border-top-right-radius: 3px;
  border-bottom-right-radius: 3px;
  flex: none;
  height: 40px;
  font-size: 14px;
  line-height: 40px;
  display: inline-block;
  padding: 0 12px;
`;

function InputGroup({ unit, $error, ...inputProps }) {
  return (
    <Wrapper>
      <GroupInput $error={$error} {...inputProps} />
      <Unit>{unit}</Unit>
    </Wrapper>
  );
}

export default InputGroup;
