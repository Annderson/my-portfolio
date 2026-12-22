import { FiChevronDown } from 'react-icons/fi';

import { languages } from './LanguageSwitcher.helper';
import { useLanguageSwitcher } from './LanguageSwitcher.hook';
import * as S from './LanguageSwitcher.styles';

export function LanguageSwitcher() {
  const { language, isOpen, rootRef, selectedLanguage, toggleOpen, selectLanguage } =
    useLanguageSwitcher();

  return (
    <S.LanguageSwitcherRoot ref={rootRef}>
      <S.LanguageTrigger
        type="button"
        aria-label={`Idioma: ${selectedLanguage.name}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={toggleOpen}
      >
        <span aria-hidden="true">{selectedLanguage.flag}</span>
        <span>{selectedLanguage.abbreviation}</span>
        <FiChevronDown aria-hidden="true" />
      </S.LanguageTrigger>
      {isOpen && (
        <S.LanguageOptions role="listbox" aria-label="Selecionar idioma">
          {languages.map((item) => (
            <S.LanguageOption
              key={item.code}
              type="button"
              role="option"
              aria-selected={item.code === language}
              onClick={() => {
                selectLanguage(item.code);
              }}
            >
              <span aria-hidden="true">{item.flag}</span>
              <span>{item.name}</span>
            </S.LanguageOption>
          ))}
        </S.LanguageOptions>
      )}
    </S.LanguageSwitcherRoot>
  );
}
