import styled from 'styled-components';

export const MainContainer = styled.main`
  position: relative;
  width: 100vw;
  height: 100vh;

  overflow: hidden;
  background-color: ${({ theme }) => theme.colors.background};
`;


export const Root = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100vw;
  max-width: 1024px;
  margin: 0 auto;
  height: auto;
  margin-bottom: 52px;
  overflow-x: hidden;
`;

