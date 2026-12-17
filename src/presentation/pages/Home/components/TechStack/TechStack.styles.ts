import styled, { css, keyframes } from 'styled-components';
import type { StackContainerProps, StackItemProps } from './TechStack.types';
import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';

const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.95);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 52px;
  height: 100vh;
  justify-content: center;
  padding: 0px 24px;
  padding-top: 80px;
  width: 100%;
  max-width: 1000px;

  @media (max-width: 768px) {
    margin-top: 24px;
  }

  @media (max-width: 480px) {
    margin-top: 48px;
    margin-bottom: 80px;
  }

  @media (max-width: 390px) {
    margin-top: 150px;
    margin-bottom: 100px;
  }
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size16};
  text-align: center;
`;

export const Eyebrow = styled.span`
  color: ${colors.yellowFd};
  font-family: Arial, Helvetica, sans-serif;
  font-size: 18px;
  letter-spacing: 4px;
  font-weight: bold;
`;

export const Title = styled.h2`
  font-size: clamp(32px, 5vw, 52px);
  font-weight: 700;
  letter-spacing: -2px;
`;

export const TitleHighlight = styled.span`
  color: #a3a3a3;
`;

export const Description = styled.p`
  color: ${colors.yellowFd};
  font-size: 18px;
  line-height: 1.6;
`;

export const StackContainer = styled.div<StackContainerProps>`
  margin: 0 auto;
  padding: 30px 10px;

  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 22px 28px;

  ${({ $isVisible }) =>
    $isVisible &&
    css`
      & > span {
        animation: ${fadeInUp} 0.5s ease-out both;
      }
    `}
`;

export const StackItem = styled.span<StackItemProps>`
  display: inline-flex;
  align-items: center;
  font-size: ${({ $fontSize }) => $fontSize};
  font-weight: ${({ $level }) =>
    $level === 'high' ? 700 : $level === 'medium' ? 500 : 700};

  color: ${({ $level }) =>
    $level === 'high'
      ? `${colors.white}`
      : $level === 'medium'
        ? `${colors.purpleC8}`
        : `${colors.purple9b}`};

  white-space: nowrap;
  cursor: default;
  user-select: none;

  opacity: 0;

  ${({ $index }) => `
    animation-delay: ${$index * 60}ms;
  `}

  transition:
    color 0.25s ease,
    transform 0.25s ease,
    text-shadow 0.25s ease;

  &:hover {
    color: ${colors.yellow};
    transform: translateY(-4px) scale(1.08);
    text-shadow: 0 0 20px rgba(255, 255, 255, 0.25);
  }

  @media (max-width: 768px) {
    font-size: ${({ $level }) =>
      $level === 'high' ? '24px' : $level === 'medium' ? '22px' : '20px'};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none !important;
    transition: none;
    opacity: 1;
  }
`;
