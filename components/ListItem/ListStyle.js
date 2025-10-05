import styled from 'styled-components'

export const List = styled.li`
  border-bottom: 1px solid #94a3b8;
  padding-left: 20px;
  padding-right: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const Para = styled.p`
  font-family: 'Roboto';
  color: #f8fafc;
  font-size: 15px;
`

export const Button = styled.button`
  border: none;
  background-color: ${props => props.bgColor};
  color: ${props => props.color};
  font-family: 'Roboto';
  font-size: 10px;
  font-weight: 500;
  border-radius: 3px;
  padding: 5px 13px 5px 13px;
  cursor: pointer;
`

export const NoPara = styled.p`
  font-family: 'Roboto';
  color: #ffffff;
  font-size: 10px;
  font-weight: 400;
  color: #94a3b8;
  padding-right: 10px;
`
