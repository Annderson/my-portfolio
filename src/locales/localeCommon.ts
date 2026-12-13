import type { Common } from '@/domain/entities/Translations';

export const localeCommon = {
  pt: {
    switchLabel: 'EN',
  },
  en: {
    switchLabel: 'PT',
  },
} satisfies Record<string, Common>;
