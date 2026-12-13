import styled, { keyframes } from 'styled-components';

import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';

const ENTRY_DELAYS = [0, 0.2, 0.35, 0.5, 0.65];

const entryDelay = (index = 0) =>
  `${ENTRY_DELAYS[Math.min(index, ENTRY_DELAYS.length - 1)]}s`;

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(32px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const popIn = keyframes`
  0% {
    opacity: 0;
    transform: scale(0.6) rotate(-15deg);
  }
  60% {
    opacity: 1;
    transform: scale(1.08) rotate(4deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
`;

export const Root = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size50};
  height: auto;
  margin: 0 auto;
  margin-bottom: ${dimensions.px.size50};
  margin-top: ${dimensions.px.size50};
  width: ${dimensions.per.fullSize};
`;

export const Header = styled.header<{ $index?: number }>`
  align-items: center;
  color: ${colors.yellow};
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size12};
  opacity: 0;
  padding: 0 ${dimensions.px.size24};
  text-align: center;

  animation: ${fadeInUp} 0.8s ease-out forwards;
  animation-delay: ${({ $index }) => entryDelay($index)};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 1;
  }
`;

export const IconBox = styled.div<{ $index?: number }>`
  align-items: center;
  background-color: ${colors.purple22};
  border: ${dimensions.px.size1} solid ${colors.purple};
  border-radius: 50%;
  box-shadow: 0 0 24px ${colors.yellow}40;
  display: flex;
  height: ${dimensions.px.size50};
  justify-content: center;
  opacity: 0;
  width: ${dimensions.px.size50};

  animation: ${popIn} 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  animation-delay: ${({ $index }) => entryDelay($index)};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 1;
  }
`;

export const Title = styled.h1<{ $index?: number }>`
  color: ${colors.white};
  font-family: 'Merienda-ExtraBold';
  font-size: 32px;
  line-height: 1.2;
  opacity: 0;
  word-break: break-word;

  animation: ${fadeInUp} 0.8s ease-out forwards;
  animation-delay: ${({ $index }) => entryDelay($index)};

  @media (max-width: 480px) {
    font-size: 26px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 1;
  }
`;

export const Subtitle = styled.p<{ $index?: number }>`
  color: ${colors.yellowFd};
  font-size: ${dimensions.px.size18};
  letter-spacing: 1px;
  opacity: 0;

  animation: ${fadeInUp} 0.8s ease-out forwards;
  animation-delay: ${({ $index }) => entryDelay($index)};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 1;
  }
`;

export const TimelineContainer = styled.div`
  max-width: 900px;
  padding: 0 ${dimensions.px.size24};
  width: ${dimensions.per.fullSize};
`;
