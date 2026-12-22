import styled from 'styled-components';

export const LanguageSwitcherRoot = styled.div`
  position: relative;
  flex: 0 0 auto;
  z-index: 3;
`;

export const LanguageTrigger = styled.button`
  align-items: center;
  display: inline-flex;
  gap: 7px;
  min-height: 40px;
  padding: 7px 10px;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
  font-family: 'Merienda-Bold';
  font-size: 14px;
  font-weight: bold;
  white-space: nowrap;
  transition: background 0.2s ease, color 0.2s ease;

  &:hover,
  &[aria-expanded='true'] {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.background};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }
`;

export const LanguageOptions = styled.div`
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  min-width: 100%;
  width: max-content;
  padding: 4px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  border-radius: 8px;
  box-shadow: 0 8px 20px #0008;
`;

export const LanguageOption = styled.button`
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: 5px;
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  display: flex;
  font: inherit;
  gap: 9px;
  min-height: 40px;
  padding: 8px 10px;
  text-align: left;
  white-space: nowrap;
  width: 100%;

  &[aria-selected='true'],
  &:hover,
  &:focus-visible {
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.background};
    outline: none;
  }
`;
