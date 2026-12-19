import type { Locale } from '@it-tech-blog/preferences';
import { CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { PageLink } from '@/components/shared/PageLink';
import { Steps } from '@/components/shared/Steps';

import { VenueSelectDemo } from '../demos/VenueSelectDemo';
import { getToc } from '../toc';

const code = {
  ko: `<label for="venue">행사장</label>
<select id="venue" name="venue">
  <option value="">행사장을 고르세요</option>
  <option value="a">A홀</option>
  <option value="b">B홀</option>
  <option value="seminar">세미나실</option>
</select>`,
  en: `<label for="venue">Venue</label>
<select id="venue" name="venue">
  <option value="">Choose a venue</option>
  <option value="a">Hall A</option>
  <option value="b">Hall B</option>
  <option value="seminar">Seminar room</option>
</select>`,
};

const content = {
  ko: {
    intro: (locale: Locale) => (
      <>
        행사장이 다섯 곳이고 그 가운데 하나를 고른다면 <code>label</code>과 <code>select</code>
        로 끝납니다. 이름, 펼침과 닫힘, 화살표와 글자 키로 찾기, Escape로 되돌리기, 터치 화면의 선택
        화면까지 브라우저와 운영체제가 맡습니다. 직접 만든 목록이 이만큼 하려면 이 장의 남은
        페이지에서 다루는 것을 모두 구현해야 합니다(
        <PageLink locale={locale} id="native-first" />
        ).
      </>
    ),
    label: 'label과 네이티브 select',
    steps: [
      'Tab으로 “행사장”에 가서 화살표로 값을 바꿔 봅니다.',
      '글자 키를 눌러 그 글자로 시작하는 행사장으로 가는지 봅니다.',
      'Space나 Alt+아래 화살표로 목록을 펼친 뒤 Escape로 닫아, 값이 어떻게 되는지 확인합니다.',
      '관찰 값에서 페이지가 추가한 키 처리가 없다는 것을 읽습니다.',
    ],
    after:
      '펼친 목록의 모양과 열리는 방식은 브라우저와 운영체제마다 다릅니다. 그 차이는 사용자가 자기 기기에서 이미 익힌 동작이므로 고칠 대상이 아닙니다.',
  },
  en: {
    intro: (locale: Locale) => (
      <>
        With five venues and one to choose, a <code>label</code> and a <code>select</code> finish
        the job. The name, opening and closing, finding with arrow and letter keys, reverting with
        Escape, and the picker on touch screens are all handled by the browser and the operating
        system. For a hand-built list to do as much, everything in the rest of this chapter has to
        be implemented (
        <PageLink locale={locale} id="native-first" />
        ).
      </>
    ),
    label: 'A label and the native select',
    steps: [
      'Tab to “Venue” and change the value with the arrow keys.',
      'Press a letter key and see it go to a venue starting with that letter.',
      'Open the list with Space or Alt+Down Arrow, close it with Escape, and check what happens to the value.',
      'In the observed values, read that the page added no key handling.',
    ],
    after:
      'How the open list looks and opens differs by browser and operating system. That difference is behavior users have already learned on their own devices, so it is not something to fix.',
  },
};

export const SelectSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.select.id}>
      <DocH2 {...toc.select} />
      <p>{c.intro(locale)}</p>
      <CodeBlock label={c.label} code={code[locale]} tone="good" />
      <Steps items={c.steps} />
      <VenueSelectDemo />
      <p>{c.after}</p>
    </section>
  );
};
