import { useLanguage } from '../../contexts/LanguageContext';
import { SwitchButton } from './LanguageSwitcher.styles';

export function LanguageSwitcher() {
  const { toggleLanguage, switchLabel } = useLanguage();

  return (
    <SwitchButton onClick={toggleLanguage} aria-label="Toggle language">
      {switchLabel}
    </SwitchButton>
  );
}