import type { NavGroup } from '@it-tech-blog/ui';
import { commonSidebarStrings } from '@it-tech-blog/ui';

export const navData: Record<'ko' | 'en', NavGroup[]> = {
  ko: [
    {
      title: '시작하기',
      items: [
        { id: 'intro', label: '01.1 누구의 어떤 활동인가', type: 'link' },
        { id: 'people-and-contexts', label: '01.2 특성과 사용 환경', type: 'link' },
        { id: 'access-methods', label: '01.3 사용 방식 비교', type: 'link' },
        { id: 'concept-boundaries', label: '01.4 네 개념 구분하기', type: 'link' },
        { id: 'barrier-report', label: '01.5 장벽 재현 기록', type: 'link' },
      ],
    },
    {
      title: '웹 플랫폼 기본',
      items: [
        { id: 'web-layers', label: '02.1 네 층의 책임', type: 'link' },
        { id: 'document-structure', label: '02.2 문서 구조', type: 'link' },
        { id: 'text-and-controls', label: '02.3 링크·버튼 선택', type: 'link' },
        { id: 'basic-forms', label: '02.4 기본 입력 폼', type: 'link' },
        { id: 'dom-order', label: '02.5 DOM 순서와 배치', type: 'link' },
        { id: 'events-and-state', label: '02.6 이벤트와 상태', type: 'link' },
        { id: 'devtools-tracing', label: '02.7 개발자 도구로 추적', type: 'link' },
      ],
    },
    {
      title: '브라우저와 보조기술',
      items: [
        { id: 'accessibility-tree', label: '03.1 DOM과 접근성 트리', type: 'link' },
        { id: 'role-name-state', label: '03.2 역할·이름·상태 읽기', type: 'link' },
        { id: 'accessibility-apis', label: '03.3 AAM과 접근성 API', type: 'link' },
        { id: 'focus-and-cursor', label: '03.4 포커스와 읽기 위치', type: 'link' },
        { id: 'screen-reader-start', label: '03.5 화면 낭독기 시작하기', type: 'link' },
        { id: 'observation-sources', label: '03.6 관찰 출처 구별', type: 'link' },
      ],
    },
    {
      title: '표준과 적용 범위',
      items: [
        { id: 'wcag-structure', label: '04.1 WCAG의 구조와 수준', type: 'link' },
        { id: 'reading-criteria', label: '04.2 성공 기준 해석', type: 'link' },
        { id: 'conformance', label: '04.3 적합성 판단', type: 'link' },
        { id: 'supporting-documents', label: '04.4 규범 문서와 보충 자료', type: 'link' },
        { id: 'kwcag-and-wcag', label: '04.5 KWCAG와 WCAG 비교', type: 'link' },
        { id: 'requirements-and-obligations', label: '04.6 표준 · 계약 · 법령 구분', type: 'link' },
      ],
    },
    {
      title: 'ARIA와 HTML 의미',
      items: [
        { id: 'native-first', label: '05.1 네이티브 HTML 우선', type: 'link' },
        { id: 'roles-and-relations', label: '05.2 역할 · 상태 · 관계 읽기', type: 'link' },
        { id: 'aria-in-html', label: '05.3 ARIA in HTML 확인', type: 'link' },
        { id: 'hiding-and-inert', label: '05.4 숨김과 inert', type: 'link' },
        { id: 'disabled-and-required', label: '05.5 비활성 · 읽기 전용 · 필수', type: 'link' },
        { id: 'fixing-controls', label: '05.6 모순된 컨트롤 고치기', type: 'link' },
      ],
    },
    {
      title: '접근 가능한 이름과 설명',
      items: [
        { id: 'name-and-label', label: '06.1 라벨 · 이름 · 설명 · 값', type: 'link' },
        { id: 'html-name-sources', label: '06.2 HTML의 이름 출처', type: 'link' },
        { id: 'labelledby-and-label', label: '06.3 이름 출처의 조건과 순서', type: 'link' },
        { id: 'reference-edge-cases', label: '06.4 숨김 · 여러 ID · 빈 값', type: 'link' },
        { id: 'descriptions-and-errors', label: '06.5 설명과 오류 메시지', type: 'link' },
        { id: 'label-in-name', label: '06.6 Label in Name 확인', type: 'link' },
      ],
    },
    {
      title: '키보드와 포커스',
      items: [
        { id: 'focus-and-tabindex', label: '07.1 포커스 이동과 tabindex', type: 'link' },
        { id: 'keys-and-defaults', label: '07.2 키 역할과 기본 동작', type: 'link' },
        { id: 'focus-visibility', label: '07.3 포커스 표시 · 대비 · 가림', type: 'link' },
        { id: 'focus-after-changes', label: '07.4 변경 뒤 포커스 위치', type: 'link' },
        { id: 'composite-focus', label: '07.5 Roving과 활성 하위 항목', type: 'link' },
        { id: 'skip-and-shortcuts', label: '07.6 건너뛰기와 문자 단축키', type: 'link' },
        { id: 'keyboard-path-check', label: '07.7 키보드 경로 검증', type: 'link' },
      ],
    },
    {
      title: '시각 표현과 반응형',
      items: [
        { id: 'contrast-conditions', label: '08.1 대비 조건과 예외', type: 'link' },
        { id: 'sensory-information', label: '08.2 색 · 모양 · 위치만의 정보', type: 'link' },
        { id: 'zoom-and-reflow', label: '08.3 확대와 Reflow', type: 'link' },
        { id: 'text-spacing', label: '08.4 텍스트 간격과 긴 문구', type: 'link' },
        { id: 'forced-colors', label: '08.5 Forced Colors와 고대비', type: 'link' },
        { id: 'covered-content', label: '08.6 고정 영역과 가상 키보드', type: 'link' },
        { id: 'hover-focus-content', label: '08.7 호버 · 포커스 추가 내용', type: 'link' },
      ],
    },
    {
      title: '콘텐츠 · 미디어 · 인지',
      items: [
        { id: 'image-alternatives', label: '09.1 이미지 대체 텍스트', type: 'link' },
        { id: 'complex-images', label: '09.2 차트 · 그림 · 지도 대안', type: 'link' },
        { id: 'svg-and-canvas', label: '09.3 SVG와 Canvas', type: 'link' },
        { id: 'math-content', label: '09.4 수식과 MathML', type: 'link' },
        { id: 'data-tables', label: '09.5 데이터 표의 관계', type: 'link' },
        { id: 'media-alternatives', label: '09.6 자막 · 대본 · 오디오 설명 · 수화', type: 'link' },
        { id: 'media-player', label: '09.7 미디어 플레이어 제어', type: 'link' },
        { id: 'motion-and-updates', label: '09.8 모션 · 점멸 · 자동 갱신', type: 'link' },
        { id: 'clear-content', label: '09.9 명확한 문장과 일관된 도움', type: 'link' },
        {
          id: 'documents-and-page-references',
          label: '09.10 다운로드 문서와 참조 위치',
          type: 'link',
        },
      ],
    },
    {
      title: '동적 상태와 비동기 결과',
      items: [
        {
          id: 'choosing-update-means',
          label: '10.1 갱신 · 포커스 · 알림 고르기',
          type: 'link',
        },
        { id: 'live-region-roles', label: '10.2 live 영역과 역할', type: 'link' },
        { id: 'live-region-scope', label: '10.3 atomic · relevant · busy', type: 'link' },
        {
          id: 'loading-and-results',
          label: '10.4 로딩 · 결과 · 빈 상태 · Toast',
          type: 'link',
        },
        { id: 'stale-responses', label: '10.5 중복 · 경쟁 응답 다루기', type: 'link' },
      ],
    },
    {
      title: '폼 · 오류 복구 · 인증',
      items: [
        { id: 'input-purpose', label: '11.1 입력 유형과 형식 안내', type: 'link' },
        {
          id: 'validation-responsibility',
          label: '11.2 네이티브 · 사용자 정의 검증',
          type: 'link',
        },
        { id: 'error-summary', label: '11.3 오류 요약과 수정 제안', type: 'link' },
        { id: 'server-errors', label: '11.4 서버 오류 뒤 값 보존', type: 'link' },
        { id: 'multi-step-forms', label: '11.5 다단계 · 조건부 · 반복 입력', type: 'link' },
        { id: 'authentication-paths', label: '11.6 비밀번호 · OTP · CAPTCHA', type: 'link' },
        {
          id: 'timeouts-and-confirmation',
          label: '11.7 시간제한 · 재인증 · 오류 예방',
          type: 'link',
        },
      ],
    },
    {
      title: '선택 · 펼침 · 탐색 컴포넌트',
      items: [
        {
          id: 'selection-controls',
          label: '12.1 Checkbox · Radio · Switch · Toggle',
          type: 'link',
        },
        { id: 'disclosure-and-accordion', label: '12.2 Disclosure와 Accordion', type: 'link' },
        { id: 'tabs-pattern', label: '12.3 Tabs의 선택과 활성화', type: 'link' },
        { id: 'navigation-and-current', label: '12.4 내비게이션과 현재 위치', type: 'link' },
        { id: 'menus-and-toolbars', label: '12.5 Menu · Menubar · Toolbar', type: 'link' },
        { id: 'slider-values', label: '12.6 Slider의 값과 터치 대안', type: 'link' },
        { id: 'spinbutton-input', label: '12.7 Spinbutton의 입력과 증감', type: 'link' },
        { id: 'window-splitter', label: '12.8 분할 영역 조절', type: 'link' },
        { id: 'carousel-pattern', label: '12.9 Carousel의 탐색과 정지', type: 'link' },
      ],
    },
    {
      title: 'Dialog · Popover · Tooltip',
      items: [
        { id: 'choosing-overlays', label: '13.1 Dialog · Popover · Tooltip 고르기', type: 'link' },
        {
          id: 'dialog-responsibilities',
          label: '13.2 네이티브 · 사용자 정의 Dialog',
          type: 'link',
        },
        { id: 'modal-dialog', label: '13.3 모달의 초점 · 닫기 · 복귀', type: 'link' },
        { id: 'tooltip-and-popover', label: '13.4 Tooltip과 Popover', type: 'link' },
        { id: 'focus-return-paths', label: '13.5 중첩 · 삭제 · 지연 뒤 복귀', type: 'link' },
      ],
    },
    {
      title: '복합 선택 · 데이터 탐색',
      items: [
        {
          id: 'choosing-list-inputs',
          label: '14.1 Select · Listbox · Combobox 고르기',
          type: 'link',
        },
        { id: 'listbox-selection', label: '14.2 Listbox의 선택과 초점', type: 'link' },
        { id: 'combobox-autocomplete', label: '14.3 Combobox와 Autocomplete', type: 'link' },
        { id: 'table-grid-treegrid', label: '14.4 Table · Grid · Treegrid 고르기', type: 'link' },
        { id: 'grid-interaction', label: '14.5 Grid의 이동 · 편집 · 정렬', type: 'link' },
        { id: 'tree-and-treegrid', label: '14.6 Tree와 Treegrid', type: 'link' },
        { id: 'date-picker', label: '14.7 Date Picker', type: 'link' },
        { id: 'virtualized-lists', label: '14.8 가상화 · 무한 스크롤 · Feed', type: 'link' },
      ],
    },
    {
      title: '모바일과 다양한 입력',
      items: [
        { id: 'mobile-test-scope', label: '15.1 반응형 · 모바일 웹 · 네이티브', type: 'link' },
        { id: 'target-size-and-cancel', label: '15.2 터치 목표와 포인터 취소', type: 'link' },
        { id: 'gesture-alternatives', label: '15.3 드래그 · 제스처의 대안', type: 'link' },
        {
          id: 'orientation-motion-keyboard',
          label: '15.4 방향 · 동작 · 확대 · 가상 키보드',
          type: 'link',
        },
        { id: 'input-switching', label: '15.5 입력 방식 전환', type: 'link' },
      ],
    },
    {
      title: 'React · Next.js 렌더링과 이동',
      items: [
        { id: 'jsx-dom-contract', label: '16.1 JSX · props와 최종 DOM', type: 'link' },
        { id: 'stable-ids', label: '16.2 안정적인 ID와 관계', type: 'link' },
        { id: 'focus-lifetime', label: '16.3 key · ref · Effect와 포커스 수명', type: 'link' },
        { id: 'portal-overlays', label: '16.4 Portal과 오버레이', type: 'link' },
        { id: 'route-transitions', label: '16.5 경로 전환의 제목 · 포커스', type: 'link' },
        { id: 'router-defaults', label: '16.6 Next.js 라우터의 기본 동작', type: 'link' },
        { id: 'streaming-states', label: '16.7 Hydration · Streaming 중간 상태', type: 'link' },
        { id: 'optimistic-recovery', label: '16.8 낙관적 갱신과 실패 복구', type: 'link' },
      ],
    },
    {
      title: '플랫폼 경계와 외부 콘텐츠',
      items: [
        {
          id: 'shadow-dom-boundaries',
          label: '17.1 Shadow DOM의 이름 · 포커스 경계',
          type: 'link',
        },
        { id: 'embedded-frames', label: '17.2 iframe · 임베드의 책임 범위', type: 'link' },
        { id: 'editor-and-user-content', label: '17.3 편집기와 사용자 생성 콘텐츠', type: 'link' },
        { id: 'css-semantics', label: '17.4 CSS 표현 변경과 의미', type: 'link' },
      ],
    },
    {
      title: '실제 보조기술 검증',
      items: [
        { id: 'support-matrix', label: '18.1 지원 조합과 판정 기준', type: 'link' },
        { id: 'nvda-windows', label: '18.2 NVDA와 Windows 브라우저', type: 'link' },
        { id: 'voiceover-macos', label: '18.3 VoiceOver와 macOS Safari', type: 'link' },
        {
          id: 'mobile-screen-readers',
          label: '18.4 iOS VoiceOver와 Android TalkBack',
          type: 'link',
        },
        { id: 'additional-environments', label: '18.5 추가 환경의 검증 계획', type: 'link' },
        { id: 'evidence-comparison', label: '18.6 차이 기록과 결함 보고', type: 'link' },
      ],
    },
    {
      title: '검사 결합',
      items: [
        { id: 'detection-coverage', label: '19.1 검사 방법별 탐지 범위', type: 'link' },
        { id: 'axe-playwright-checks', label: '19.2 axe와 Playwright 검사', type: 'link' },
        { id: 'behavior-tests', label: '19.3 행동으로 검증하기', type: 'link' },
        { id: 'storybook-checks', label: '19.4 Storybook의 변형과 조합', type: 'link' },
        { id: 'manual-checks', label: '19.5 수동 검사 점검표', type: 'link' },
        { id: 'evidence-management', label: '19.6 판정과 회귀 근거', type: 'link' },
      ],
    },
    {
      title: '디자인 시스템',
      items: [
        { id: 'accessibility-contracts', label: '20.1 접근성 계약 정의', type: 'link' },
        { id: 'accessible-tokens', label: '20.2 접근성 토큰 설계', type: 'link' },
        { id: 'component-api-defaults', label: '20.3 컴포넌트 API와 기본값', type: 'link' },
        { id: 'external-components', label: '20.4 외부 컴포넌트 평가', type: 'link' },
        { id: 'ownership-and-regression', label: '20.5 책임과 변경 회귀', type: 'link' },
      ],
    },
    {
      title: '재현과 감사',
      items: [
        { id: 'report-reproduction', label: '21.1 제보를 최소 재현으로', type: 'link' },
        { id: 'cause-layers', label: '21.2 원인 계층 찾기', type: 'link' },
        { id: 'audit-scope-and-sample', label: '21.3 감사 범위와 표본', type: 'link' },
        { id: 'wcag-kwcag-records', label: '21.4 기준별 판정 기록', type: 'link' },
        { id: 'remediation-priority', label: '21.5 개선 순서 정하기', type: 'link' },
        {
          id: 'retest-and-platform-reports',
          label: '21.6 재검증 보고와 플랫폼 제보',
          type: 'link',
        },
      ],
    },
    {
      title: '참여와 운영',
      items: [
        { id: 'participant-evaluation', label: '22.1 당사자와 과업 평가', type: 'link' },
        { id: 'definition-of-done', label: '22.2 완료 기준과 담당자', type: 'link' },
        { id: 'procurement-and-claims', label: '22.3 외부 서비스와 주장 검토', type: 'link' },
        {
          id: 'feedback-and-change-management',
          label: '22.4 제보 이력과 변경 관리',
          type: 'link',
        },
      ],
    },
    {
      title: '종합 과제',
      items: [
        { id: 'registration-brief', label: '23.1 범위와 재현 계획', type: 'link' },
        { id: 'registration-repair', label: '23.2 직접 수정과 대안', type: 'link' },
        { id: 'registration-evidence', label: '23.3 검증과 한계', type: 'link' },
        { id: 'registration-change', label: '23.4 계약 · 회귀 · 새 변경', type: 'link' },
      ],
    },
  ],
  en: [
    {
      title: 'Getting Started',
      items: [
        { id: 'intro', label: '01.1 Whose activities', type: 'link' },
        { id: 'people-and-contexts', label: '01.2 People and contexts', type: 'link' },
        { id: 'access-methods', label: '01.3 Ways of using the web', type: 'link' },
        { id: 'concept-boundaries', label: '01.4 Four concepts apart', type: 'link' },
        { id: 'barrier-report', label: '01.5 Barrier records', type: 'link' },
      ],
    },
    {
      title: 'Web Platform Basics',
      items: [
        { id: 'web-layers', label: '02.1 Four layers', type: 'link' },
        { id: 'document-structure', label: '02.2 Document structure', type: 'link' },
        { id: 'text-and-controls', label: '02.3 Links and buttons', type: 'link' },
        { id: 'basic-forms', label: '02.4 Basic forms', type: 'link' },
        { id: 'dom-order', label: '02.5 DOM order and layout', type: 'link' },
        { id: 'events-and-state', label: '02.6 Events and state', type: 'link' },
        { id: 'devtools-tracing', label: '02.7 Tracing with devtools', type: 'link' },
      ],
    },
    {
      title: 'Browsers and Assistive Technology',
      items: [
        {
          id: 'accessibility-tree',
          label: '03.1 The DOM and the accessibility tree',
          type: 'link',
        },
        { id: 'role-name-state', label: '03.2 Role, name, and state', type: 'link' },
        { id: 'accessibility-apis', label: '03.3 AAMs and accessibility APIs', type: 'link' },
        { id: 'focus-and-cursor', label: '03.4 Focus and reading position', type: 'link' },
        { id: 'screen-reader-start', label: '03.5 Starting a screen reader', type: 'link' },
        { id: 'observation-sources', label: '03.6 Sources of observation', type: 'link' },
      ],
    },
    {
      title: 'Standards and Scope',
      items: [
        { id: 'wcag-structure', label: '04.1 WCAG structure and levels', type: 'link' },
        { id: 'reading-criteria', label: '04.2 Interpreting criteria', type: 'link' },
        { id: 'conformance', label: '04.3 Judging conformance', type: 'link' },
        {
          id: 'supporting-documents',
          label: '04.4 Normative and supporting documents',
          type: 'link',
        },
        { id: 'kwcag-and-wcag', label: '04.5 KWCAG and WCAG', type: 'link' },
        {
          id: 'requirements-and-obligations',
          label: '04.6 Standards, contracts, and law',
          type: 'link',
        },
      ],
    },
    {
      title: 'ARIA and HTML Semantics',
      items: [
        { id: 'native-first', label: '05.1 Native HTML first', type: 'link' },
        { id: 'roles-and-relations', label: '05.2 Roles, states, and relations', type: 'link' },
        { id: 'aria-in-html', label: '05.3 Checking ARIA in HTML', type: 'link' },
        { id: 'hiding-and-inert', label: '05.4 Hiding and inert', type: 'link' },
        { id: 'disabled-and-required', label: '05.5 Disabled, read-only, required', type: 'link' },
        { id: 'fixing-controls', label: '05.6 Fixing contradicting controls', type: 'link' },
      ],
    },
    {
      title: 'Accessible Names and Descriptions',
      items: [
        { id: 'name-and-label', label: '06.1 Label, name, description, value', type: 'link' },
        { id: 'html-name-sources', label: '06.2 HTML name sources', type: 'link' },
        { id: 'labelledby-and-label', label: '06.3 Conditions and precedence', type: 'link' },
        { id: 'reference-edge-cases', label: '06.4 Hidden, several IDs, empty', type: 'link' },
        { id: 'descriptions-and-errors', label: '06.5 Descriptions and errors', type: 'link' },
        { id: 'label-in-name', label: '06.6 Checking Label in Name', type: 'link' },
      ],
    },
    {
      title: 'Keyboard and Focus',
      items: [
        { id: 'focus-and-tabindex', label: '07.1 Focus movement and tabindex', type: 'link' },
        { id: 'keys-and-defaults', label: '07.2 Key roles and defaults', type: 'link' },
        { id: 'focus-visibility', label: '07.3 Focus visibility and obscuring', type: 'link' },
        { id: 'focus-after-changes', label: '07.4 Focus after changes', type: 'link' },
        { id: 'composite-focus', label: '07.5 Roving and active descendant', type: 'link' },
        { id: 'skip-and-shortcuts', label: '07.6 Skip links and shortcuts', type: 'link' },
        { id: 'keyboard-path-check', label: '07.7 Verifying a keyboard path', type: 'link' },
      ],
    },
    {
      title: 'Visual Presentation and Responsive Layout',
      items: [
        { id: 'contrast-conditions', label: '08.1 Contrast conditions', type: 'link' },
        { id: 'sensory-information', label: '08.2 Beyond color and position', type: 'link' },
        { id: 'zoom-and-reflow', label: '08.3 Zoom and reflow', type: 'link' },
        { id: 'text-spacing', label: '08.4 Text spacing and long strings', type: 'link' },
        { id: 'forced-colors', label: '08.5 Forced colors and contrast', type: 'link' },
        { id: 'covered-content', label: '08.6 Fixed areas and virtual keyboards', type: 'link' },
        { id: 'hover-focus-content', label: '08.7 Content on hover or focus', type: 'link' },
      ],
    },
    {
      title: 'Content, Media, and Cognition',
      items: [
        { id: 'image-alternatives', label: '09.1 Image text alternatives', type: 'link' },
        { id: 'complex-images', label: '09.2 Charts, figures, and maps', type: 'link' },
        { id: 'svg-and-canvas', label: '09.3 SVG and Canvas', type: 'link' },
        { id: 'math-content', label: '09.4 Math and MathML', type: 'link' },
        { id: 'data-tables', label: '09.5 Data table relationships', type: 'link' },
        {
          id: 'media-alternatives',
          label: '09.6 Captions, transcripts, description, sign',
          type: 'link',
        },
        { id: 'media-player', label: '09.7 Media player controls', type: 'link' },
        { id: 'motion-and-updates', label: '09.8 Motion, flashing, and updates', type: 'link' },
        { id: 'clear-content', label: '09.9 Clear text and consistent help', type: 'link' },
        {
          id: 'documents-and-page-references',
          label: '09.10 Documents and page references',
          type: 'link',
        },
      ],
    },
    {
      title: 'Dynamic State and Async Results',
      items: [
        { id: 'choosing-update-means', label: '10.1 Update, focus, or message', type: 'link' },
        { id: 'live-region-roles', label: '10.2 Live regions and roles', type: 'link' },
        { id: 'live-region-scope', label: '10.3 atomic, relevant, and busy', type: 'link' },
        {
          id: 'loading-and-results',
          label: '10.4 Loading, results, empty, toast',
          type: 'link',
        },
        { id: 'stale-responses', label: '10.5 Duplicate and racing responses', type: 'link' },
      ],
    },
    {
      title: 'Forms, Error Recovery, and Authentication',
      items: [
        { id: 'input-purpose', label: '11.1 Input types and format hints', type: 'link' },
        {
          id: 'validation-responsibility',
          label: '11.2 Native and custom validation',
          type: 'link',
        },
        { id: 'error-summary', label: '11.3 Error summary and suggestions', type: 'link' },
        { id: 'server-errors', label: '11.4 Values after server errors', type: 'link' },
        { id: 'multi-step-forms', label: '11.5 Steps, conditions, repeated entry', type: 'link' },
        { id: 'authentication-paths', label: '11.6 Passwords, OTP, and CAPTCHA', type: 'link' },
        {
          id: 'timeouts-and-confirmation',
          label: '11.7 Time limits, re-auth, prevention',
          type: 'link',
        },
      ],
    },
    {
      title: 'Selection, Disclosure, and Navigation Components',
      items: [
        { id: 'selection-controls', label: '12.1 Checkbox, radio, switch, toggle', type: 'link' },
        { id: 'disclosure-and-accordion', label: '12.2 Disclosure and accordion', type: 'link' },
        { id: 'tabs-pattern', label: '12.3 Tab selection and activation', type: 'link' },
        {
          id: 'navigation-and-current',
          label: '12.4 Navigation and current location',
          type: 'link',
        },
        { id: 'menus-and-toolbars', label: '12.5 Menu, menubar, and toolbar', type: 'link' },
        { id: 'slider-values', label: '12.6 Slider values and touch alternatives', type: 'link' },
        { id: 'spinbutton-input', label: '12.7 Spinbutton input and steps', type: 'link' },
        { id: 'window-splitter', label: '12.8 Resizing split panes', type: 'link' },
        { id: 'carousel-pattern', label: '12.9 Carousel navigation and pausing', type: 'link' },
      ],
    },
    {
      title: 'Dialogs, Popovers, and Tooltips',
      items: [
        { id: 'choosing-overlays', label: '13.1 Choosing dialog, popover, tooltip', type: 'link' },
        { id: 'dialog-responsibilities', label: '13.2 Native and custom dialogs', type: 'link' },
        { id: 'modal-dialog', label: '13.3 Modal focus, closing, return', type: 'link' },
        { id: 'tooltip-and-popover', label: '13.4 Tooltips and popovers', type: 'link' },
        { id: 'focus-return-paths', label: '13.5 Return after nesting and removal', type: 'link' },
      ],
    },
    {
      title: 'Composite Selection and Data Navigation',
      items: [
        {
          id: 'choosing-list-inputs',
          label: '14.1 Choosing select, listbox, combobox',
          type: 'link',
        },
        { id: 'listbox-selection', label: '14.2 Listbox selection and focus', type: 'link' },
        { id: 'combobox-autocomplete', label: '14.3 Combobox and autocomplete', type: 'link' },
        { id: 'table-grid-treegrid', label: '14.4 Choosing table, grid, treegrid', type: 'link' },
        { id: 'grid-interaction', label: '14.5 Grid movement, editing, sorting', type: 'link' },
        { id: 'tree-and-treegrid', label: '14.6 Tree and treegrid', type: 'link' },
        { id: 'date-picker', label: '14.7 Date picker', type: 'link' },
        {
          id: 'virtualized-lists',
          label: '14.8 Virtualization, infinite scroll, feed',
          type: 'link',
        },
      ],
    },
    {
      title: 'Mobile and Input Methods',
      items: [
        { id: 'mobile-test-scope', label: '15.1 Responsive, mobile web, native', type: 'link' },
        {
          id: 'target-size-and-cancel',
          label: '15.2 Target size and pointer cancel',
          type: 'link',
        },
        { id: 'gesture-alternatives', label: '15.3 Drag and gesture alternatives', type: 'link' },
        {
          id: 'orientation-motion-keyboard',
          label: '15.4 Orientation, motion, zoom, keyboard',
          type: 'link',
        },
        { id: 'input-switching', label: '15.5 Switching input methods', type: 'link' },
      ],
    },
    {
      title: 'React and Next.js Rendering',
      items: [
        { id: 'jsx-dom-contract', label: '16.1 JSX, props, and the final DOM', type: 'link' },
        { id: 'stable-ids', label: '16.2 Stable IDs and relationships', type: 'link' },
        { id: 'focus-lifetime', label: '16.3 key, ref, Effect, and focus lifetime', type: 'link' },
        { id: 'portal-overlays', label: '16.4 Portals and overlays', type: 'link' },
        { id: 'route-transitions', label: '16.5 Route transitions and focus', type: 'link' },
        { id: 'router-defaults', label: '16.6 Next.js router defaults', type: 'link' },
        { id: 'streaming-states', label: '16.7 Hydration and streaming states', type: 'link' },
        { id: 'optimistic-recovery', label: '16.8 Optimistic updates and recovery', type: 'link' },
      ],
    },
    {
      title: 'Platform Boundaries and External Content',
      items: [
        { id: 'shadow-dom-boundaries', label: '17.1 Shadow DOM names and focus', type: 'link' },
        { id: 'embedded-frames', label: '17.2 iframes, embeds, and responsibility', type: 'link' },
        { id: 'editor-and-user-content', label: '17.3 Editors and user content', type: 'link' },
        { id: 'css-semantics', label: '17.4 CSS presentation and meaning', type: 'link' },
      ],
    },
    {
      title: 'Verifying with Real Assistive Technology',
      items: [
        { id: 'support-matrix', label: '18.1 Support combinations and criteria', type: 'link' },
        { id: 'nvda-windows', label: '18.2 NVDA and Windows browsers', type: 'link' },
        { id: 'voiceover-macos', label: '18.3 VoiceOver and macOS Safari', type: 'link' },
        {
          id: 'mobile-screen-readers',
          label: '18.4 iOS VoiceOver and Android TalkBack',
          type: 'link',
        },
        {
          id: 'additional-environments',
          label: '18.5 Planning additional environments',
          type: 'link',
        },
        {
          id: 'evidence-comparison',
          label: '18.6 Recording differences and reports',
          type: 'link',
        },
      ],
    },
    {
      title: 'Combining Checks',
      items: [
        { id: 'detection-coverage', label: '19.1 What each check detects', type: 'link' },
        { id: 'axe-playwright-checks', label: '19.2 axe and Playwright checks', type: 'link' },
        { id: 'behavior-tests', label: '19.3 Verifying through behavior', type: 'link' },
        {
          id: 'storybook-checks',
          label: '19.4 Variants and combinations in Storybook',
          type: 'link',
        },
        { id: 'manual-checks', label: '19.5 Manual checklist', type: 'link' },
        { id: 'evidence-management', label: '19.6 Outcomes and regression evidence', type: 'link' },
      ],
    },
    {
      title: 'Design Systems',
      items: [
        {
          id: 'accessibility-contracts',
          label: '20.1 Defining accessibility contracts',
          type: 'link',
        },
        { id: 'accessible-tokens', label: '20.2 Designing accessible tokens', type: 'link' },
        { id: 'component-api-defaults', label: '20.3 Component APIs and defaults', type: 'link' },
        { id: 'external-components', label: '20.4 Evaluating external components', type: 'link' },
        {
          id: 'ownership-and-regression',
          label: '20.5 Ownership and change regression',
          type: 'link',
        },
      ],
    },
    {
      title: 'Reproduction and Audits',
      items: [
        { id: 'report-reproduction', label: '21.1 From report to reproduction', type: 'link' },
        { id: 'cause-layers', label: '21.2 Finding the cause layer', type: 'link' },
        { id: 'audit-scope-and-sample', label: '21.3 Audit scope and sample', type: 'link' },
        { id: 'wcag-kwcag-records', label: '21.4 Verdict records per standard', type: 'link' },
        { id: 'remediation-priority', label: '21.5 Ordering fixes', type: 'link' },
        {
          id: 'retest-and-platform-reports',
          label: '21.6 Retest reports and platform reports',
          type: 'link',
        },
      ],
    },
    {
      title: 'Participation and Operations',
      items: [
        {
          id: 'participant-evaluation',
          label: '22.1 Evaluating tasks with users',
          type: 'link',
        },
        {
          id: 'definition-of-done',
          label: '22.2 Completion criteria and owners',
          type: 'link',
        },
        {
          id: 'procurement-and-claims',
          label: '22.3 External services and claims',
          type: 'link',
        },
        {
          id: 'feedback-and-change-management',
          label: '22.4 Report history and change management',
          type: 'link',
        },
      ],
    },
    {
      title: 'Capstone',
      items: [
        { id: 'registration-brief', label: '23.1 Scope and reproduction plan', type: 'link' },
        { id: 'registration-repair', label: '23.2 Fixing and alternatives', type: 'link' },
        { id: 'registration-evidence', label: '23.3 Verification and limits', type: 'link' },
        {
          id: 'registration-change',
          label: '23.4 Contract, regression, and a new change',
          type: 'link',
        },
      ],
    },
  ],
};

export const sidebarStrings = {
  ko: {
    ...commonSidebarStrings.ko,
    title: 'A11y Lab',
    subtitle: '모두를 위한 웹 접근성 실험실',
  },
  en: {
    ...commonSidebarStrings.en,
    title: 'A11y Lab',
    subtitle: 'Web Accessibility Lab for Everyone',
  },
};
