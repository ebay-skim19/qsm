import { useState } from 'react';
import styled from 'styled-components';
import Input from './Input';
import theme from '../styles/theme';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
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

const InputRow = styled.div`
  display: flex;
  align-items: stretch;
`;

const GroupInput = styled(Input)`
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  flex: 1;
`;

const InlineCounter = styled.div`
  box-sizing: border-box;
  color: #4d5159;
  text-align: center;
  white-space: nowrap;
  border: 1px solid #dddddd;
  border-left: 0;
  border-top-right-radius: 3px;
  border-bottom-right-radius: 3px;
  flex: none;
  height: 40px;
  font-size: 12px;
  padding: 0 10px;
  display: flex;
  align-items: center;
`;

const CurrentCount = styled.span`
  color: ${theme.colors.primary};
  font-weight: bold;
`;

const MaxCount = styled.span`
  color: #888888;
  font-weight: normal;
`;

function FormField({ label, maxLength, placeholder, style, ...rest }) {
  const [value, setValue] = useState('');

  return (
    <Wrapper>
      {label && <Label>{label}</Label>}
      {maxLength ? (
        <InputRow style={style}>
          <GroupInput
            value={value}
            onChange={(e) => setValue(e.target.value)}
            maxLength={maxLength}
            placeholder={placeholder}
            {...rest}
          />
          <InlineCounter>
            <CurrentCount>{value.length}</CurrentCount>
            <MaxCount> / {maxLength}</MaxCount>
          </InlineCounter>
        </InputRow>
      ) : (
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          style={style}
          {...rest}
        />
      )}
    </Wrapper>
  );
}

export default FormField;
