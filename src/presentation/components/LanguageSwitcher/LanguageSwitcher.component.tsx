import { useLanguage } from '../../contexts/LanguageContext';
import * as S from './LanguageSwitcher.styles';

export function LanguageSwitcher() {
  const { toggleLanguage, switchLabel } = useLanguage();

  return (
    <S.SwitchButton onClick={toggleLanguage} aria-label="Toggle language">
      {switchLabel}
    </S.SwitchButton>
  );
}
