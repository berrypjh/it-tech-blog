'use client';

import type { Locale } from '@it-tech-blog/preferences';
import { DocTable, PracticeFrame } from '@it-tech-blog/ui';
import { useLang } from '@it-tech-blog/utils';

import { TextField } from '@berrypjh/react-ui';

export type RecordContent = {
  practice: string;
  instructions: string;
  reveal: string;
  caption: string;
  head: [string, string];
  /** 칸 이름. 장면마다 같은 칸을 같은 순서로 적는다. */
  labels: string[];
  /** 장면 제목과, labels와 같은 순서의 풀이. */
  scenes: { title: string; model: string[] }[];
};

/** 15장의 관찰 기록 양식. 장면마다 같은 칸을 적고 풀이와 대조한다. 입력은 어디에도 보내거나 저장하지 않는다. */
export const RecordForm = ({ content }: { content: Record<Locale, RecordContent> }) => {
  const c = useLang(content);

  return (
    <PracticeFrame label={c.practice} instructions={c.instructions}>
      {c.scenes.map((scene) => (
        <fieldset
          key={scene.title}
          className="flex min-w-0 flex-col gap-sm rounded-sm border border-stroke-light p-md"
        >
          <legend className="px-xs font-semiBold text-text-default">{scene.title}</legend>
          <div className="grid gap-sm sm:grid-cols-2">
            {c.labels.map((label) => (
              <TextField key={label} label={`${scene.title} — ${label}`} multiline rows={2} />
            ))}
          </div>
          <details className="rounded-sm border border-stroke-light p-md text-xsm">
            <summary className="cursor-pointer font-semiBold text-text-default">
              {c.reveal} — {scene.title}
            </summary>
            <DocTable
              caption={`${c.caption} — ${scene.title}`}
              head={c.head}
              rows={c.labels.map((label, i) => [label, scene.model[i]])}
            />
          </details>
        </fieldset>
      ))}
    </PracticeFrame>
  );
};
