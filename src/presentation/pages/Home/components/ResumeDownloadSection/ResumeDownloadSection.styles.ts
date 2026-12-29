import styled, { keyframes } from 'styled-components';

import colors from '@/styles/colors';

const enter = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Content = styled.section`
  align-items: center;
  animation: ${enter} 700ms 120ms ease-out both;
  background: linear-gradient(135deg, #190028cc, #0a0a1acc);
  border: 1px solid ${colors.purple}99;
  border-left: 4px solid ${colors.yellow};
  border-radius: 24px;
  box-shadow: 0 16px 44px #00000033;
  box-sizing: border-box;
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 18px;
  max-width: 760px;
  min-width: 0;
  padding: 36px 28px;
  text-align: center;
  width: 100%;

  @media (max-width: 480px) {
    gap: 12px;
    padding: 30px 18px 24px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const Title = styled.h2`
  color: ${colors.yellow};
  font-family: 'Merienda-ExtraBold';
  font-size: clamp(24px, 4vw, 32px);
  margin: 0;
`;

export const Description = styled.p`
  color: ${colors.yellowFd};
  font-size: 16px;
  line-height: 1.6;
  margin: 0;
  max-width: 540px;
`;

export const LayoutFieldset = styled.fieldset`
  border: 0;
  margin: 4px 0 0;
  max-width: 560px;
  min-width: 0;
  padding: 0;
  width: 100%;
`;

export const LayoutLegend = styled.legend`
  color: ${colors.white};
  font-size: 15px;
  font-weight: 700;
  margin: 0 auto 12px;
`;

export const LayoutOptions = styled.div`
  display: grid;
  gap: 12px;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const LayoutOption = styled.label<{ $selected: boolean }>`
  align-items: flex-start;
  background: ${({ $selected }) => ($selected ? `${colors.purple}44` : '#ffffff08')};
  border: 1px solid
    ${({ $selected }) => ($selected ? colors.yellow : `${colors.purple}99`)};
  border-radius: 14px;
  color: ${colors.white};
  cursor: pointer;
  display: flex;
  gap: 10px;
  padding: 14px;
  text-align: left;
  transition:
    background 180ms ease,
    border-color 180ms ease,
    transform 180ms ease;

  &:hover {
    transform: translateY(-2px);
  }

  input {
    accent-color: ${colors.yellow};
    flex: 0 0 auto;
    margin: 3px 0 0;
  }

  span {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  strong {
    font-size: 14px;
  }

  small {
    color: ${colors.yellowFd};
    font-size: 12px;
    line-height: 1.4;
  }

  &:focus-within {
    outline: 2px solid ${colors.yellow};
    outline-offset: 3px;
  }
`;

export const DownloadButton = styled.button`
  align-items: center;
  background: ${colors.purple};
  border: 1px solid ${colors.yellow};
  border-radius: 12px;
  color: ${colors.white};
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-weight: 700;
  gap: 10px;
  justify-content: center;
  margin-top: 4px;
  min-height: 48px;
  padding: 12px 22px;
  transition:
    background 180ms ease,
    box-shadow 180ms ease,
    transform 180ms ease;

  &:hover:not(:disabled) {
    background: ${colors.purple2f};
    box-shadow: 0 0 24px ${colors.purple}99;
    transform: translateY(-2px);
  }

  &:focus-visible {
    outline: 2px solid ${colors.yellow};
    outline-offset: 4px;
  }

  &:disabled {
    cursor: wait;
    opacity: 0.75;
  }
`;

export const ErrorMessage = styled.p`
  color: #ff9aa8;
  font-size: 14px;
  margin: 0;
`;
