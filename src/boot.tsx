// Ilovaning o'zi: main.tsx joriy til kursini yuklagach chaqiradi.
import { StrictMode } from 'react';
import { installVisitPing } from './engine/visit';
import { installTelegramApp } from './engine/tg-app';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { StoreProvider } from './state/store';
import { AccountProvider } from './state/account';
import { AppLockGate } from './components/AppLockGate';
import { IconDefs } from './components/Icons';
import { installSheetDrag } from './engine/sheetDrag';
import { installLiveTick } from './engine/liveTick';
import { installRipple } from './engine/ripple';
import { initI18n } from './i18n';

export function boot(): void {
  installRipple();
  installSheetDrag();
  installLiveTick();
  installVisitPing();
  installTelegramApp();

  // Yengil rejim: sekin qurilmalarda (kam xotira/protsessor) shisha blur o'chiriladi — ilova qotmaydi.
  try {
    const saved = localStorage.getItem('salut.lite');
    const nav = navigator as Navigator & { deviceMemory?: number };
    const weak = (nav.deviceMemory ?? 8) <= 3 || (navigator.hardwareConcurrency ?? 8) <= 3;
    // Android ilova (WebView) ichida doim yengil rejim: WebView blur va cheksiz animatsiyalarni sekin chizadi.
    const w = window as Window & { AndroidAuth?: unknown; AndroidAdMob?: unknown };
    const inApp = !!w.AndroidAuth || !!w.AndroidAdMob || /; wv\)/.test(navigator.userAgent);
    if (inApp) document.documentElement.classList.add('app');
    if (inApp || saved === '1' || (saved !== '0' && weak)) document.documentElement.classList.add('lite');
  } catch {
    /* e'tiborsiz */
  }

  // Interfeys tili: o'zbekchadan boshqa bo'lsa — lug'at yuklangach chiziladi (o'zbekcha matn «miltillamasin»).
  void initI18n()
    .catch(() => undefined)
    .then(() =>
      createRoot(document.getElementById('root')!).render(
        <StrictMode>
          <StoreProvider>
            <AccountProvider>
              <IconDefs />
              <AppLockGate>
                <App />
              </AppLockGate>
            </AccountProvider>
          </StoreProvider>
        </StrictMode>,
      ),
    );
}
