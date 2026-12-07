import styled, { keyframes } from 'styled-components';

import dimensions from '@/styles/dimensions';

export const Root = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  font-family: 'LXGWWenKaiTC-Light';
  height: auto;
  gap: 50px;
  margin-top: 50px;
  margin-bottom: 50px;
`;

export const DescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 70%;

  @media (max-width: 968px) {
    width: 80%;
    padding: 0 48px;
  }

  @media (max-width: 768px) {
    width: 100%;
  }

  @media (max-width: 480px) {
    padding: 0 24px;
  }
`;

const slideInFromRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(1600px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideInFromLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-1600px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

export const Description = styled.h3<{
  $direction?: 'left' | 'right';
  $index?: number;
}>`
  font-size: ${dimensions.px.size24};
  letter-spacing: 1px;
  white-space: wrap;
  display: inline-block;
  max-width: 90%;
  text-align: left;
  opacity: 0;

  animation: ${({ $direction }) =>
      $direction === 'left' ? slideInFromLeft : slideInFromRight}
    1s ease-out forwards;
  animation-delay: ${({ $index = 0 }) => `${$index * 1}s`};

  @media (max-width: 768px) {
    font-size: 22px;
  }

  @media (max-width: 480px) {
    white-space: normal;
    border-right: none;
    max-width: 100%;
    text-align: center;
  }

  /* Acessibilidade: respeita "prefers-reduced-motion" */
  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 1;
  }
`;
