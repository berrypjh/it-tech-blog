/** 21.3 표본 실습의 고정 자료. 가상의 행사 서비스이고, 무작위 추출 결과 V11은 교육용으로 미리 정한 값이다. */

export type Stage = 'structured' | 'random' | 'process';

export const STAGES: Stage[] = ['structured', 'random', 'process'];

const STRUCTURED = ['V01', 'V02', 'V03', 'V04', 'V05', 'V06', 'V07', 'V08', 'V09', 'V10'];
const RANDOM = ['V11'];
const PROCESS = ['V12', 'V13', 'V14'];

export type Selection = {
  /** 이 단계까지 표본에 든 뷰. */
  included: string[];
  /** 이 단계에서 새로 더한 뷰. */
  added: string[];
  /** 표본이 일부만 포함한 과정에서 아직 빠져 있는 뷰. */
  missing: string[];
};

/** 단계마다 처음 상태에서 다시 계산한다. 앞에서 고른 단계의 결과를 쌓지 않는다. */
export const selectionOf = (stage: Stage): Selection => {
  if (stage === 'structured') return { included: STRUCTURED, added: [], missing: [] };
  if (stage === 'random')
    return { included: [...STRUCTURED, ...RANDOM], added: RANDOM, missing: PROCESS };
  return { included: [...STRUCTURED, ...RANDOM, ...PROCESS], added: PROCESS, missing: [] };
};
