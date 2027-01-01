import styled, { keyframes } from 'styled-components';

import colors from '@/styles/colors';

const enter = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Card = styled.article`
  animation: ${enter} 700ms ease-out both;
  background: linear-gradient(135deg, #190028cc, #0a0a1acc);
  border: 1px solid ${colors.purple}99;
  border-left: 4px solid ${colors.yellow};
  border-radius: 18px;
  box-shadow: 0 14px 38px #0000002e;
  box-sizing: border-box;
  max-width: 760px;
  min-width: 0;
  padding: 28px 32px;
  text-align: left;
  width: 100%;

  @media (max-width: 480px) {
    padding: 28px 18px 22px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Title = styled.h2`
  color: ${colors.yellow};
  font-family: 'Merienda-ExtraBold';
  font-size: clamp(24px, 4vw, 32px);
  margin: 0 0 18px;
`;

export const LanguageList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  list-style: none;
  margin: 0;
  padding: 0;
`;

export const LanguageItem = styled.li`
  align-items: center;
  background: #ffffff08;
  border: 1px solid ${colors.purple}99;
  border-radius: 10px;
  display: flex;
  flex: 1 1 180px;
  gap: 20px;
  justify-content: space-between;
  color: ${colors.white};
  font-size: 18px;
  line-height: 1.5;
  padding: 10px 16px;
`;

export const LanguageName = styled.span`
  font-weight: 700;
`;

export const LanguageLevel = styled.span`
  color: ${colors.purpleC8};
  font-size: 14px;
`;
