import styled from 'styled-components'

export const HomeContainer = styled.div`
  min-height: 100vh;
  background-color: #161624;
  padding: 5px 50px 5px 50px;
`

export const Heading = styled.h1`
  font-family: 'Roboto';
  color: #ffffff;
  font-size: 30px;
  font-weight: 500;
`

export const CountryList = styled.ul`
  list-style-type: none;
  padding: 0px;
  border: 1px solid #94a3b8;
  border-radius: 5px;
  background-color: #1f1f2f;
  height: 30vh;
  overflow-y: scroll;
`

export const VideoTabContainer = styled.ul`
  list-style-type: none;
  padding: 0px;
  min-height: 50vh;
  display: flex;
  flex-wrap: wrap;
`

export const Novideo = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 30vh;
  width: 100%;
`

export const NoPara = styled.p`
  font-family: 'Roboto';
  color: #ffffff;
  font-size: 20px;
  font-weight: 400;
`
