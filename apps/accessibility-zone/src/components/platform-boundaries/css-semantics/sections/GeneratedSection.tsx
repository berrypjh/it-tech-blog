import type { Locale } from '@it-tech-blog/preferences';
import { Callout, CodeBlock, DocH2 } from '@it-tech-blog/ui';

import { StatusBadgeDemo } from '../demos/StatusBadgeDemo';
import { getToc } from '../toc';

const code = {
  ko: `/* 생성 콘텐츠 판: 상태가 스타일시트에만 있다 */
<p class="s17-closed-ko">S17 참가 신청</p>
.s17-closed-ko::after { content: ' 접수 마감'; }

/* 문서 텍스트 판: 상태가 문서에 있다 */
<p>S17 참가 신청 <strong>접수 마감</strong></p>

/* 장식은 생성 콘텐츠로 두어도 뜻이 줄지 않는다 */
.s17-decor::before { content: '◆ '; }`,
  en: `/* generated-content version: the status lives only in the stylesheet */
<p class="s17-closed-en">S17 registration</p>
.s17-closed-en::after { content: ' Registration closed'; }

/* document-text version: the status is in the document */
<p>S17 registration <strong>Registration closed</strong></p>

/* decoration can stay in generated content without losing meaning */
.s17-decor::before { content: '◆ '; }`,
};

const content = {
  ko: {
    intro:
      '과업은 가상의 행사 S17의 공지에서 참가 신청이 아직 열려 있는지 읽는 것입니다. “접수 마감”은 이 과업의 답이므로 빠지면 안 되는 상태입니다. 옆의 마름모 기호는 없어도 뜻이 같은 장식입니다.',
    predict:
      '먼저 예상해 보세요. “접수 마감”을 ::after의 content로만 넣으면 그 요소의 textContent에 들어 있을까요? 화면 낭독기는 그 글자를 읽을까요?',
    codeLabel: '같은 화면을 만드는 두 가지 방법',
    answer:
      '첫 질문의 답은 실습의 관찰 값에서 바로 확인할 수 있습니다. 둘째 질문은 이 페이지가 답할 수 없습니다. 접근 가능한 이름 계산 1.1 권고는 내용에서 이름을 낼 때 CSS 생성 콘텐츠의 글자를 포함하라고 적지만, 그것은 이름 계산의 한 단계이고 모든 조합이 모든 자리에서 그 글자를 읽는다는 보장이 아닙니다.',
    after:
      '그래서 이 글의 정책은 단순합니다. 과업의 답이 되는 상태는 문서의 글자로 쓰고, 생성 콘텐츠에는 없어져도 뜻이 같은 장식만 둡니다. 실습 아래의 문장처럼, 예시 밖의 본문에도 상태를 글로 남겨 두었습니다.',
    calloutTitle: '일괄 실패도, 무조건 읽힘도 아닙니다',
    callout:
      'WCAG의 실패 기법 F87은 장식이 아닌 내용을 ::before와 ::after로 넣는 것을 1.3.1의 실패로 적었지만, 지금은 폐기된 기법입니다. 폐기 안내는 CSS 생성 콘텐츠가 언제나 실패인 것은 아니며, 글자를 선택할 수 없는 것 같은 다른 사용성 문제가 남을 수 있다고 적습니다. 생성 콘텐츠를 발견했다고 곧바로 실패로 채점하지도, 읽힐 테니 괜찮다고 넘기지도 않습니다.',
  },
  en: {
    intro:
      'The task is to read from the notice of the fictional event S17 whether registration is still open. “Registration closed” is the answer to this task, so it is a status that must not be lost. The diamond mark next to it is decoration that changes nothing when removed.',
    predict:
      'Predict first. If “Registration closed” is inserted only as the content of ::after, is it in the element’s textContent? Does a screen reader read that text?',
    codeLabel: 'Two ways to build the same screen',
    answer:
      'You can check the answer to the first question right in the exercise’s observed values. This page cannot answer the second. The Accessible Name Computation 1.1 Recommendation says to include CSS generated text when computing a name from content, but that is one step of name computation, not a guarantee that every combination reads that text in every place.',
    after:
      'So this page’s policy is simple. Write the status that answers the task as document text, and keep only decoration that changes nothing when removed in generated content. As in the sentence under the exercise, the status is also left in words in the body outside the example.',
    calloutTitle: 'Neither an automatic failure nor always read',
    callout:
      'WCAG failure technique F87 listed inserting non-decorative content with ::before and ::after as a failure of 1.3.1, but it is now obsolete. Its obsolescence notice says CSS-generated content does not always constitute a failure, and that other usability issues, such as unselectable text, may remain. Do not grade generated content as a failure on sight, and do not wave it through because it will probably be read.',
  },
};

export const GeneratedSection = ({ locale }: { locale: Locale }) => {
  const c = content[locale];
  const toc = getToc(locale);

  return (
    <section aria-labelledby={toc.generated.id}>
      <DocH2 {...toc.generated} />
      <p>{c.intro}</p>
      <p>{c.predict}</p>
      <CodeBlock code={code[locale]} label={c.codeLabel} />
      <StatusBadgeDemo />
      <p>{c.answer}</p>
      <p>{c.after}</p>
      <Callout variant="pitfall" title={c.calloutTitle}>
        {c.callout}
      </Callout>
    </section>
  );
};
