import type { Translations } from '@/domain/entities/Translations';
import type { Language } from '../useCases/GetProfile';

export type Namespace = keyof Translations;

export interface TranslationPort {
  get<K extends Namespace>(namespace: K, language: Language): Translations[K];
}