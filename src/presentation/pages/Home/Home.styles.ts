import styled from 'styled-components';

export const Root = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100vw;
  margin: 0 auto;
  height: auto;
  margin-bottom: 0;
`;

export const PageSection = styled.section`
  align-items: center;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  min-height: 100vh;
  min-height: 100svh;
  width: 100%;

  @media (max-width: 480px) {
    &:last-child {
      padding: 48px 0 24px;
    }
  }
`;

