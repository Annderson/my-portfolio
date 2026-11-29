import styled from 'styled-components';

import dimensions from '@/styles/dimensions';

export const Root = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  height: auto;
  gap: 50px;
  justify-content: center;
  margin-top: 50px;
  margin-bottom: 50px;
`;

export const DescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  width: 80%;
  @media (max-width: 768px) {
    width: 100%;
  }
`

export const Description = styled.h3`
  font-family: 'LXGWWenKaiTC-Light';
  font-size: ${dimensions.px.size24};
  letter-spacing: 1px;
  overflow: hidden;
  white-space: wrap;
  display: inline-block;
  max-width: 90%;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 22px;
  }

  @media (max-width: 480px) {
    white-space: normal;
    border-right: none;
  }
`;