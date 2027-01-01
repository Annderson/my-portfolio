import styled, { css, keyframes } from 'styled-components';

const pageTurnIn = keyframes`
  from {
    opacity: 0;
    transform: perspective(1400px) translateX(100px) rotateY(-16deg);
    transform-origin: left center;
    filter: brightness(0.72);
  }
  to {
    opacity: 1;
    transform: perspective(1400px) translateX(0) rotateY(0);
    transform-origin: left center;
    filter: brightness(1);
  }
`;

const pageTurnOut = keyframes`
  from {
    opacity: 1;
    transform: perspective(1400px) translateX(0) rotateY(0);
    transform-origin: left center;
    filter: brightness(1);
  }
  to {
    opacity: 0;
    transform: perspective(1400px) translateX(-100px) rotateY(12deg);
    transform-origin: left center;
    filter: brightness(0.72);
  }
`;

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

export const PageSection = styled.section<{ $phase: 'hidden' | 'entering' | 'visible' | 'leaving' }>`
  align-items: center;
  backface-visibility: hidden;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  min-height: 100vh;
  min-height: 100svh;
  opacity: ${({ $phase }) => ($phase === 'visible' ? 1 : 0)};
  transform: ${({ $phase }) =>
    $phase === 'visible'
      ? 'perspective(1400px) translateX(0) rotateY(0)'
      : $phase === 'hidden'
        ? 'perspective(1400px) translateX(100px) rotateY(-16deg)'
        : 'none'};
  transform-origin: left center;
  width: 100%;

  ${({ $phase }) => $phase === 'entering' && css`
    animation: ${pageTurnIn} 650ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
  `}

  ${({ $phase }) => $phase === 'leaving' && css`
    animation: ${pageTurnOut} 500ms cubic-bezier(0.5, 0, 0.8, 0.3) both;
  `}

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    animation: none;
  }

  @media (max-width: 480px) {
    &:last-child {
      padding: 48px 0 24px;
    }
  }
`;

