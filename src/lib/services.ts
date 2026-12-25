import type { IconName } from './icons';

/** Same types and descriptions as the app (`CleaningType` in Models.kt). No fixed prices. */
export const cleaningTypes: { name: string; hint: string; icon: IconName }[] = [
  { name: 'Leve', hint: 'Pó e manutenção, casa já bem cuidada', icon: 'feather' },
  { name: 'Padrão', hint: 'Faxina do dia a dia', icon: 'broom' },
  { name: 'Pesada', hint: 'Acúmulo, cantos e esforço extra', icon: 'bucket' },
  { name: 'Profunda', hint: 'Casa parada ou muito suja', icon: 'home' },
  { name: 'Pós-obra', hint: 'Pó de obra, tinta e entulho', icon: 'ruler' },
];

export const extras = ['Lavar roupa', 'Passar roupa', 'Vidros', 'Paredes', 'Louça'];
