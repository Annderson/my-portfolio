import styled, { css, keyframes } from 'styled-components';
import type { SkillLevel } from '../../Home.types';
import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';

const fadeInUp = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Section = styled.section`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 28px;
  justify-content: center;
  min-height: 100vh;
  min-height: 100svh;
  max-width: 1120px;
  padding: 80px 24px 36px;
  width: 100%;
`;

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${dimensions.px.size12};
  text-align: center;
`;

export const Eyebrow = styled.span`
  color: ${colors.yellowFd};
  font-family: Arial, Helvetica, sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 3px;
`;

export const Title = styled.h2`
  font-size: clamp(30px, 4vw, 46px);
  font-weight: 700;
  letter-spacing: -1px;
  margin: 0;
`;

export const Description = styled.p`
  color: ${colors.yellowFd};
  font-size: 16px;
  line-height: 1.6;
  margin: 0 auto;
  max-width: 680px;
`;

export const StackContainer = styled.div<{ $isVisible: boolean }>`
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;

  ${({ $isVisible }) =>
    $isVisible &&
    css`
      & > article {
        animation: ${fadeInUp} 450ms ease-out both;
      }

      & > article:nth-child(2) { animation-delay: 50ms; }
      & > article:nth-child(3) { animation-delay: 100ms; }
      & > article:nth-child(4) { animation-delay: 150ms; }
      & > article:nth-child(5) { animation-delay: 200ms; }
      & > article:nth-child(6) { animation-delay: 250ms; }
      & > article:nth-child(7) { animation-delay: 300ms; }
    `}

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
  }

  @media (prefers-reduced-motion: reduce) {
    & > article {
      animation: none !important;
      opacity: 1;
    }
  }
`;

export const CategoryCard = styled.article`
  min-width: 0;
  padding: 16px;
  border: 1px solid ${colors.purple}99;
  border-radius: 14px;
  background: linear-gradient(145deg, #190028cc, #0a0a1acc);
`;

export const CategoryTitle = styled.h3`
  color: ${colors.yellow};
  font-size: 16px;
  margin: 0 0 12px;
`;

export const TechnologyGrid = styled.div`
  display: grid;
  gap: 8px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
`;

export const TechnologyCard = styled.div`
  align-items: flex-start;
  background: #ffffff08;
  border: 1px solid #ffffff12;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  padding: 10px;
  transition: border-color 180ms ease, transform 180ms ease;

  &:hover {
    border-color: ${colors.purpleC8};
    transform: translateY(-2px);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const TechnologyName = styled.span`
  align-items: center;
  color: ${colors.white};
  display: flex;
  font-size: 12px;
  font-weight: 600;
  gap: 7px;
  line-height: 1.3;
  min-height: 26px;
  overflow-wrap: anywhere;

  svg {
    color: ${colors.purpleC8};
    flex: 0 0 auto;
    font-size: 18px;
  }
`;

export const ExperienceBadge = styled.span<{ $level: SkillLevel }>`
  background: ${({ $level }) =>
    $level === 'high' ? `${colors.yellow}22` : $level === 'medium' ? `${colors.purpleC8}22` : '#ffffff10'};
  border: 1px solid ${({ $level }) =>
    $level === 'high' ? `${colors.yellow}88` : $level === 'medium' ? `${colors.purpleC8}88` : '#ffffff44'};
  border-radius: 999px;
  color: ${({ $level }) =>
    $level === 'high' ? colors.yellow : $level === 'medium' ? colors.purpleC8 : colors.white};
  font-size: 10px;
  line-height: 1.2;
  padding: 3px 7px;
`;
