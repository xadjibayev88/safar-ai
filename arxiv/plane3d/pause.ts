// three.js'siz kichik modul: sahifa almashayotganda maskot bir zumga to'xtaydi.
// App shu fayldan chaqiradi — shunda 3D dvigatel asosiy paketga tushmaydi.
export const planePause = { until: 0 };

export function pausePlanes(ms: number): void {
  planePause.until = performance.now() + ms;
}
