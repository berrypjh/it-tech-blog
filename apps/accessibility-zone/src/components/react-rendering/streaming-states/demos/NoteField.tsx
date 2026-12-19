'use client';

import { useId, useState } from 'react';

import { useLang } from '@it-tech-blog/utils';

import { cx } from '@berrypjh/react-ui';

import { controlClass } from '@/components/widgets/shared/styles';

import { fieldClass } from '../../shared/sessions';

const content = {
  ko: {
    label: '관찰 메모 (어디에도 저장되지 않음)',
    hint: '결과가 늦게 와도 여기 적은 글과 초점은 그대로 남아야 합니다.',
    count: (n: number) => `메모 글자 수: ${n}`,
  },
  en: {
    label: 'Observation note (not saved anywhere)',
    hint: 'What you type here, and focus, must stay even when the result arrives late.',
    count: (n: number) => `Characters in the note: ${n}`,
  },
};

/** 16.7의 경계 밖 입력. 서버와 첫 클라이언트 출력이 같도록 빈 값에서 시작하고, 글자 수는 조작을 받기 시작한 뒤에만 바뀐다. */
export const NoteField = () => {
  const c = useLang(content);
  const id = useId();
  const [note, setNote] = useState('');

  return (
    <div className="flex flex-col gap-xs">
      <label htmlFor={id} className="font-semiBold text-text-default">
        {c.label}
      </label>
      <input
        id={id}
        value={note}
        onChange={(event) => setNote(event.target.value)}
        aria-describedby={`${id}-hint`}
        autoComplete="off"
        className={cx(controlClass, fieldClass)}
      />
      <p id={`${id}-hint`} className="text-xxsm text-text-light">
        {c.hint}
      </p>
      <p>{c.count(note.length)}</p>
    </div>
  );
};
