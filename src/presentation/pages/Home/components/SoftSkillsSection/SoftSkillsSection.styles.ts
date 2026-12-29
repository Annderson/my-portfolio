import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Section = styled.section`
  width: calc(100% - 48px);
  max-width: 1040px;
  padding: 88px 0 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 36px;
`;

export const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  max-width: 720px;
  text-align: center;
`;

export const Eyebrow = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 3px;
`;

export const Title = styled.h2`
  margin: 0;
  font-size: clamp(32px, 5vw, 48px);
  letter-spacing: -1px;
`;

export const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: 17px;
  line-height: 1.65;
`;

export const SkillList = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const SkillCard = styled.li`
  padding: 22px 20px;
  border: 1px solid #532b88;
  border-radius: 14px;
  background: #11001c;
  transition: transform 180ms ease, border-color 180ms ease;

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.colors.primary};
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const SkillTitle = styled.h3`
  margin: 0 0 8px;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 18px;
`;

export const SkillDescription = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text};
  font-size: 14px;
  line-height: 1.6;
`;

export const AboutLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 22px;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
  text-decoration: none;
  transition: background 180ms ease, color 180ms ease;

  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.background};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
  }
`;
