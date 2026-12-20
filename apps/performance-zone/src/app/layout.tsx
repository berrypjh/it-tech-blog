import { PreferencesProviders, ThemeDetectionScript } from '@it-tech-blog/preferences';
import {
  getServerFontFamily,
  getServerFontSize,
  getServerLocale,
  getServerMotion,
  getServerTheme,
} from '@it-tech-blog/preferences/server';
import { UIThemeBridge } from '@it-tech-blog/ui';

import { AppShell } from '@/components/shell';

import '@berrypjh/react-ui/styles.css';
import '@it-tech-blog/ui/zone-transition.css';
import './global.css';

/** 라이트/다크 설정에 대응하는 react-ui 테마. 둘 다 cyan·slate 계열로 짝을 이룬다. */
const uiThemes = { light: 'frost', dark: 'midnight' } as const;

export const generateMetadata = async () => {
  const locale = await getServerLocale();
  return locale === 'en'
    ? {
        title: 'Perf Lab — Web Performance Lab',
        description: 'A hands-on learning platform for web performance.',
      }
    : {
        title: 'Perf Lab — 웹 성능 실험실',
        description: '웹 성능 학습 플랫폼. 실습과 예제로 웹 성능을 측정하고 개선해 보세요.',
      };
};

const RootLayout = async ({ children }: { children: React.ReactNode }) => {
  const [theme, locale, fontSize, motion, fontFamily] = await Promise.all([
    getServerTheme(),
    getServerLocale(),
    getServerFontSize(),
    getServerMotion(),
    getServerFontFamily(),
  ]);

  return (
    <html
      lang={locale}
      className={theme}
      data-font-size={fontSize}
      data-motion={motion === 'reduce' ? 'reduce' : undefined}
      data-font={fontFamily}
    >
      <head>
        <ThemeDetectionScript />
      </head>
      <body>
        <PreferencesProviders
          theme={theme}
          locale={locale}
          fontSize={fontSize}
          motion={motion}
          fontFamily={fontFamily}
        >
          <UIThemeBridge themes={uiThemes}>
            <AppShell>{children}</AppShell>
          </UIThemeBridge>
        </PreferencesProviders>
      </body>
    </html>
  );
};

export default RootLayout;
