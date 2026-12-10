import {StrictMode, useState, type ComponentType} from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './print.css';
import {Theme} from '@astryxdesign/core/theme';
import {InternationalizationProvider} from '@astryxdesign/core/i18n';
import koKR from '@astryxdesign/core/locales/ko-KR.generated.js';
import {themes, defaultThemeSlug} from './astryx-themes';
import Shell, {type Mode} from './Shell';

// 페이지마다 HTML이 자기 페이지를 직접 import 해서 mount 한다(각 index.html 끝의 inline script).
// 예전처럼 여기서 경로를 보고 lazy import 하면 main.js를 다 받고 실행한 뒤에야 페이지 코드를 받기 시작해
// 느린 모바일 망에서 한 번 더 기다린다. HTML에서 바로 import 하면 Vite가 modulepreload를 붙여 같이 받는다.

// 저장소 접근이 막힌 브라우저(사생활 보호 모드 등)에서는 시스템 설정으로 동작한다.
function savedMode(): Mode {
  try {
    const mode = localStorage.getItem('mode');
    return mode === 'light' || mode === 'dark' ? mode : 'system';
  } catch {
    return 'system';
  }
}

function App({Page, current}: {Page: ComponentType; current: string}) {
  const [mode, setMode] = useState(savedMode);
  function changeMode(next: Mode) {
    setMode(next);
    try {
      localStorage.setItem('mode', next);
    } catch {
      // 저장 실패 시 이번 방문에만 적용된다.
    }
  }
  // 내장 라벨(본문으로 건너뛰기·닫기·확대/축소 등)을 한국어로. 없으면 영어 기본값이 나온다.
  return (
    <InternationalizationProvider locale="ko-KR" messages={{'ko-KR': koKR}}>
      <Theme theme={themes[defaultThemeSlug]} mode={mode}>
        <Shell current={current} mode={mode} onModeChange={changeMode}>
          <Page />
        </Shell>
      </Theme>
    </InternationalizationProvider>
  );
}

export function mount(Page: ComponentType, current: string) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App Page={Page} current={current} />
    </StrictMode>,
  );
}
