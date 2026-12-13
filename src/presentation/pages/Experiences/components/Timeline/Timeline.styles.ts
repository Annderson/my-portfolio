import styled, { keyframes } from 'styled-components';

import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';

const LINE_WIDTH = dimensions.px.size2;
const MARKER_SIZE = dimensions.px.size18;

const drawLine = keyframes`
  from {
    transform: scaleY(0);
  }
  to {
    transform: scaleY(1);
  }
`;

const markerPop = keyframes`
  0% {
    opacity: 0;
    transform: scale(0);
  }
  55% {
    opacity: 1;
    transform: scale(1.45);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
`;

/** Entrada dos itens: deslizam da esquerda, crescem e perdem o desfoque. */
const revealItem = keyframes`
  from {
    opacity: 0;
    filter: blur(10px);
    transform: translateX(-80px) scale(0.92);
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: translateX(0) scale(1);
  }
`;

const revealHighlight = keyframes`
  from {
    opacity: 0;
    filter: blur(10px);
    transform: translateY(56px) scale(0.94);
  }
  to {
    opacity: 1;
    filter: blur(0);
    transform: translateY(0) scale(1);
  }
`;

export const Timeline = styled.ol`
  display: flex;
  flex-direction: column;
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
  width: 100%;
`;

export const TimelineItem = styled.li<{ $isRevealed?: boolean }>`
  display: flex;
  gap: ${dimensions.px.size24};
  padding-bottom: ${dimensions.px.size50};
  position: relative;

  opacity: ${({ $isRevealed }) => ($isRevealed ? 1 : 0)};
  will-change: opacity, transform, filter;

  animation: ${({ $isRevealed }) => ($isRevealed ? revealItem : 'none')}
    1s cubic-bezier(0.16, 1, 0.3, 1) both;

  &:last-child {
    padding-bottom: 0;
  }

  /* Linha contínua da timeline, desenhada junto com o item em 1.2s */
  &::before {
    background: linear-gradient(
      to bottom,
      ${colors.purple9b},
      ${colors.purple}
    );
    content: '';
    left: calc(${MARKER_SIZE} / 2 - ${LINE_WIDTH} / 2);
    position: absolute;
    top: ${dimensions.px.size10};
    bottom: 0;
    width: ${LINE_WIDTH};
    transform-origin: top;

    animation: ${({ $isRevealed }) => ($isRevealed ? drawLine : 'none')} 1.2s
      cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  &:last-child::before {
    display: none;
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;

    &::before {
      animation: none;
      transform: none;
    }
  }
`;

export const Marker = styled.span<{
  $secondary?: boolean;
  $delay?: number;
  $isRevealed?: boolean;
}>`
  align-items: center;
  background-color: ${colors.yellow};
  border: ${dimensions.px.size4} solid ${colors.purpleDark};
  border-radius: 50%;
  box-shadow:
    0 0 0 ${dimensions.px.size3} ${colors.purple},
    0 0 16px ${dimensions.px.size2} ${colors.yellow}99;
  color: ${colors.purpleDark};
  display: flex;
  flex-shrink: 0;
  font-size: ${dimensions.px.size10};
  font-weight: bold;
  justify-content: center;
  height: ${MARKER_SIZE};
  width: ${MARKER_SIZE};
  margin-top: ${dimensions.px.size10};
  position: relative;
  z-index: 1;

  opacity: ${({ $isRevealed }) => ($isRevealed ? 1 : 0)};

  animation: ${({ $isRevealed }) => ($isRevealed ? markerPop : 'none')} 0.6s
    cubic-bezier(0.34, 1.56, 0.64, 1) both;
  animation-delay: ${({ $delay = 0 }) => `${$delay}s`};

  ${({ $secondary }) =>
    $secondary &&
    `
      background-color: ${colors.yellow};
      border-width: ${dimensions.px.size3};
      box-shadow: 0 0 0 ${dimensions.px.size2} ${colors.purple};
      height: ${dimensions.px.size10};
      width: ${dimensions.px.size10};
      margin-top: ${dimensions.px.size18};
    `}

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size16};
  width: 100%;
`;

export const Highlight = styled.div<{ $isRevealed?: boolean; $delay?: number }>`
  align-items: flex-start;
  display: flex;
  gap: ${dimensions.px.size12};
  width: 100%;

  opacity: ${({ $isRevealed }) => ($isRevealed ? 1 : 0)};

  animation: ${({ $isRevealed }) =>
      $isRevealed ? revealHighlight : 'none'}
    0.85s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: ${({ $delay = 0 }) => `${$delay}s`};

  @media (max-width: 480px) {
    gap: ${dimensions.px.size8};
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    animation: none;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size8};
`;

export const RoleRow = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${dimensions.px.size12};
`;

export const Role = styled.h3`
  color: ${colors.white};
  font-family: 'Merienda-SemiBold';
  font-size: ${dimensions.px.size20};
  line-height: 1.3;
`;

export const Company = styled.span`
  align-items: center;
  color: ${colors.yellow};
  display: inline-flex;
  font-size: ${dimensions.px.size16};
  gap: ${dimensions.px.size4};
  letter-spacing: 0.5px;
`;

export const Meta = styled.div`
  align-items: center;
  color: ${colors.yellowFd};
  display: flex;
  flex-wrap: wrap;
  font-size: ${dimensions.px.size14};
  gap: ${dimensions.px.size8};
`;

export const Period = styled.span`
  font-weight: bold;
`;

export const Dot = styled.span`
  color: ${colors.yellowFd};
`;

export const Location = styled.span`
  color: ${colors.yellowFd};
`;

export const Card = styled.article`
  background-color: ${colors.purple22};
  border-left: ${dimensions.px.size3} solid ${colors.purple};
  border-radius: ${dimensions.px.size12};
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size12};
  padding: ${dimensions.px.size16} ${dimensions.px.size20};
  width: 100%;

  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;

  &:hover {
    border-color: ${colors.yellow};
    box-shadow: 0 0 24px ${colors.purple}80;
    transform: translateY(-2px);
  }

  @media (max-width: 480px) {
    padding: ${dimensions.px.size12} ${dimensions.px.size14};
  }
`;

export const BlockText = styled.p`
  color: ${colors.purpleLight};
  font-size: ${dimensions.px.size16};
  line-height: 1.7;
  margin: 0;
`;

export const Bullet = styled.span`
  color: ${colors.yellow};
  font-weight: bold;
  margin-right: ${dimensions.px.size8};
`;

export const ImpactText = styled.span`
  color: ${colors.purpleC8};
`;

export const ImpactLabel = styled.strong`
  color: ${colors.yellow};
`;

export const TechList = styled.ul`
  align-items: center;
  color: ${colors.yellow};
  display: flex;
  flex-wrap: wrap;
  gap: ${dimensions.px.size8};
  list-style: none;
  margin: 0;
  padding: 0;
`;

export const Tech = styled.li`
  background-color: ${colors.purple32};
  border: ${dimensions.px.size1} solid ${colors.purple};
  border-radius: ${dimensions.px.size20};
  color: ${colors.purpleLight};
  font-size: ${dimensions.px.size12};
  padding: ${dimensions.px.size4} ${dimensions.px.size12};

  transition:
    background-color 0.25s ease,
    color 0.25s ease;

  &:hover {
    background-color: ${colors.purple};
    color: ${colors.white};
  }
`;
