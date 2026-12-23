// Ilovaning o'zi: main.tsx joriy til kursini yuklagach chaqiradi.
import { StrictMode } from 'react';
import { installVisitPing } from './engine/visit';
import { catchInvite } from './engine/friends';
import { installTelegramApp } from './engine/tg-app';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { AppError } from './components/AppError';
import { StoreProvider } from './state/store';
import { AccountProvider } from './state/account';
import { AppLockGate } from './components/AppLockGate';
import { IconDefs } from './components/Icons';
import { installSheetExit } from './engine/sheetExit';
import { installKeyboardFlag } from './engine/keyboard';
import { initTelegramChrome } from './engine/telegram';
import { installSheetDrag } from './engine/sheetDrag';
import { installLiveTick } from './engine/liveTick';
import { installRipple } from './engine/ripple';
import { initI18n } from './i18n';

export function boot(): void {
  installRipple();
  installSheetDrag();
  installSheetExit();
  installKeyboardFlag();
  installLiveTick();
  installVisitPing();
  catchInvite();
  installTelegramApp();
  initTelegramChrome();

  // Interfeys tili: o'zbekchadan boshqa bo'lsa — lug'at yuklangach chiziladi (o'zbekcha matn «miltillamasin»).
  void initI18n()
    .catch(() => undefined)
    .then(() =>
      createRoot(document.getElementById('root')!).render(
        <StrictMode>
          <AppError>
            <StoreProvider>
              <AccountProvider>
                <IconDefs />
                <AppLockGate>
                  <App />
                </AppLockGate>
              </AccountProvider>
            </StoreProvider>
          </AppError>
        </StrictMode>,
      ),
    );
}
