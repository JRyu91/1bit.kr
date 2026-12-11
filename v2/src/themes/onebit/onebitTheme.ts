import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// 색은 Astryx 기본(Neutral)에 포인트 색 하나만 얹는다.
export const onebitTheme = defineTheme({
  name: 'onebit',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.15},
    body: {
      family: 'Noto Sans KR',
      fallbacks: 'system-ui, sans-serif',
    },
    heading: {weight: 'bold'},
    code: {family: 'Noto Sans KR', fallbacks: 'system-ui, sans-serif'},
  },
  // 포인트 색: 포트폴리오 PDF와 같은 계열의 진한 그린. 다크 모드는 밝은 그린으로, 그 위 글자는 어둡게.
  tokens: {
    '--color-accent': ['#2F6B3E', '#7DC895'],
    '--color-on-accent': ['#FFFFFF', '#0B140E'],
    // Neutral 은 강조 글자를 검정/흰색으로 고정해 둬서 따로 맞춘다.
    '--color-text-accent': ['#2F6B3E', '#7DC895'],
    '--color-icon-accent': ['#2F6B3E', '#7DC895'],
  },
  // 한글은 단어 중간에서 줄이 바뀌지 않게 어절 단위로 끊는다.
  components: {
    // 버튼 글자는 본문보다 한 단계 작게(16→15px).
    button: {base: {fontSize: '0.9375rem'}},
    heading: {base: {letterSpacing: '-0.02em', wordBreak: 'keep-all'}}, text: {base: {wordBreak: 'keep-all'}}},
});
