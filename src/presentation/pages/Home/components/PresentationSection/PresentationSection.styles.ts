import styled, { keyframes } from 'styled-components';

import colors from '@/styles/colors';
import dimensions from '@/styles/dimensions';

export const HomeContainer = styled.div`
  align-items: stretch;
  box-sizing: border-box;
  display: flex;
  gap: 32px;
  height: 100vh;
  justify-content: space-between;
  padding: 16px;
  width: 100%;
  max-width: 1024px;

  @media (max-width: 1024px) {
    gap: 24px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    justify-content: center;
    gap: 32px;
    height: auto;
    padding: 24px 16px;
  }
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-evenly;
  max-width: 50%;

  @media (max-width: 768px) {
    max-width: 100%;
    width: 100%;
    height: auto;
    justify-content: center;
    gap: 32px;
    text-align: center;
    align-items: center;
  }
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  @media (max-width: 768px) {
    align-items: center;
  }
`;

export const SceneWrapper = styled.div`
  align-items: center;
  display: flex;
  flex: 1;
  justify-content: flex-end;
  max-width: 50%;
  height: auto;
  align-self: stretch;

  @media (max-width: 768px) {
    justify-content: center;
    max-width: 100%;
    width: 100%;
    height: 500px;
    flex: none;
  }
`;

export const ProfileImg = styled.img`
  border-radius: 213px;
  filter: drop-shadow(0px 0px 10px ${colors.yellow});
  height: 400px;
  width: 300px;
  object-fit: cover;
  max-width: 100%;

  @media (max-width: 768px) {
    height: 280px;
    width: 220px;
  }

  @media (max-width: 480px) {
    height: 220px;
    width: 180px;
  }
`;

export const TextName = styled.h1`
  font-family: 'Merienda-ExtraBold';
  font-size: ${dimensions.px.size42};
  word-break: break-word;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 32px;
  }

  @media (max-width: 480px) {
    font-size: 26px;
  }
`;

export const WelcomeMessage = styled.p`
  color: ${colors.yellowFd};
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 1px;
  margin: 0;
`;

export const Introduction = styled.p`
  color: ${colors.purpleC8};
  font-size: 16px;
  line-height: 1.65;
  margin: 0;
  max-width: 520px;

  @media (max-width: 768px) {
    max-width: 600px;
  }
`;

const digital = keyframes`
  to   { border-right-color: ${colors.yellow}aa; }
  from { border-right-color: transparent; }
`;

const typing = keyframes`
  0% { width: 0; }
  50% { width: calc(var(--chars) * 1ch); }
  100% { width: calc(var(--chars) * 1ch); }
`;

export const TextProfessional = styled.h2<{ $chars: number }>`
  --chars: ${({ $chars }) => $chars};
  --typing-duration: ${({ $chars }) => `${$chars * 0.08}s`};
  --pause: 5s;
  --total: calc(var(--typing-duration) + var(--pause));

  animation:
    ${digital} 0.75s steps(1) infinite normal,
    ${typing} var(--total) steps(${({ $chars }) => $chars}) infinite normal;

  border-right: ${dimensions.px.size2} solid ${colors.yellow}aa;
  color: ${colors.yellow};
  font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
  font-size: ${dimensions.px.size32};
  font-weight: 100;
  letter-spacing: 1px;
  overflow: hidden;
  text-shadow:
    2px 2px 6px ${colors.yellow},
    2px 2px 1em ${colors.yellow},
    2px 2px 0.5em ${colors.yellow};
  white-space: nowrap;
  display: inline-block;
  width: 0;
  max-width: 100%;

  @media (max-width: 768px) {
    font-size: 22px;
  }

  @media (max-width: 480px) {
    white-space: normal;
    animation: ${digital} 0.75s steps(1) infinite normal;
    border-right: none;
    width: auto;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    width: auto;
    border-right: none;
  }
`;

export const LinkIconContainer = styled.div`
  align-items: center;
  display: flex;
  gap: 24px;
  margin-top: 32px;

  @media (max-width: 768px) {
    justify-content: center;
    margin-top: 16px;
    gap: 16px;
  }
`;

export const LinkIcon = styled.a`
  background-color: ${colors.purple2f};
  border-radius: ${dimensions.px.size8};
  cursor: pointer;
  display: flex;
  padding: ${dimensions.px.size8};
  transition: background-color 0.2s;

  svg {
    color: ${colors.purpleC8};
    height: ${dimensions.px.size32};
    width: ${dimensions.px.size32};
  }

  :hover {
    color: ${colors.yellow};
  }

  @media (max-width: 768px) {
    svg {
      height: 28px;
      width: 28px;
    }
  }
`;
