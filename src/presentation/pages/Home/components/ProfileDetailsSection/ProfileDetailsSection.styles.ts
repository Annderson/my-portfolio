import styled from 'styled-components';

export const Layout = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 24px;
  justify-content: center;
  max-width: 760px;
  width: calc(100% - 48px);

  @media (max-width: 480px) {
    gap: 16px;
    width: calc(100% - 32px);
  }
`;
