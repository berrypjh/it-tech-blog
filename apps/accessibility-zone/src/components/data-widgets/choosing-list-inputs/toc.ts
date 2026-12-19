import { tocOf } from '@it-tech-blog/ui';

export const getToc = tocOf(
  {
    select: 'native-select-first',
    variations: 'three-variations',
    options: 'inside-an-option',
    autocomplete: 'two-autocompletes',
    summary: 'summary',
    references: 'references',
  },
  {
    ko: {
      select: '값이 적고 정해져 있으면 네이티브 select',
      variations: '요구가 바뀌면 고르는 것도 바뀐다',
      options: 'option 안에는 조작 요소를 넣지 않는다',
      autocomplete: 'autocomplete와 aria-autocomplete는 다른 속성이다',
      summary: '핵심 요약',
      references: '참고 자료',
    },
    en: {
      select: 'With few fixed values, the native select',
      variations: 'When the need changes, so does the choice',
      options: 'No interactive elements inside an option',
      autocomplete: 'autocomplete and aria-autocomplete are different attributes',
      summary: 'Key takeaways',
      references: 'References',
    },
  },
);
