import colors from '@/styles/colors'
import styled, { keyframes } from 'styled-components'

const marqueeAnimation = keyframes`
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
`

export const Container = styled.section`
  width: 100vw;
  overflow: hidden;
  padding: 24px 0;
  background-color: ${colors.purpleC8}33;

  mask-image: linear-gradient(
    to right,
    transparent,
    black 8%,
    black 92%,
    transparent
  );

  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    black 8%,
    black 92%,
    transparent
  );

  &:hover {
    ${''}
    & > div {
      animation-play-state: paused;
    }
  }
`

export const Track = styled.div`
  display: flex;
  width: max-content;

  animation: ${marqueeAnimation} 45s linear infinite;

  will-change: transform;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    width: 100%;
  }
`

export const ItemsGroup = styled.div`
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 48px;

  padding-right: 48px;
`

export const StackItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
  color: ${colors.yellowFd};
  padding: 4px;

  transition:
    color 0.3s ease,
    transform 0.3s ease;

  &:hover {
    color: ${colors.white};
    transform: translateY(-3px);
    box-shadow: 0 0 4px 2px ${colors.white};
  }
`

export const StackIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 24px;
  color: inherit;

  transition:
    transform 0.3s ease,
    color 0.3s ease;

  ${StackItem}:hover & {
    transform: scale(1.15);
  }
`

export const StackLabel = styled.span`
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  letter-spacing: 0.2px;
`