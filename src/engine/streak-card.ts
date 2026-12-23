// Seriya bosqichi rasmi (1080×1350): Safar, kunlar soni va ilova nomi. Telefonning «Ulashish» oynasiga beriladi yoki yuklab olinadi.
const W = 1080, H = 1350;
const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => {
  const i = new Image();
  i.onload = () => ok(i);
  i.onerror = no;
  i.src = src;
});

export async function streakCard(days: number, label: string, still: string): Promise<Blob> {
  await Promise.all([document.fonts?.load('800 260px "Plus Jakarta Sans"'), document.fonts?.load('700 54px "Plus Jakarta Sans"')]);
  const img = await load(still);
  const cv = document.createElement('canvas');
  cv.width = W;
  cv.height = H;
  const c = cv.getContext('2d')!;
  c.fillStyle = '#070B24';
  c.fillRect(0, 0, W, H);
  const g = c.createLinearGradient(0, H * 0.35, W, H);
  g.addColorStop(0, '#1A3FD6');
  g.addColorStop(1, '#7440F0');
  c.fillStyle = g;
  c.beginPath();
  c.roundRect(60, 560, W - 120, H - 620, 80);
  c.fill();
  c.textAlign = 'center';
  c.fillStyle = '#FFBE3D';
  c.font = '800 260px "Plus Jakarta Sans", sans-serif';
  c.fillText(String(days), W / 2, 360, W - 160);
  c.fillStyle = '#EEF2FF';
  c.font = '700 54px "Plus Jakarta Sans", sans-serif';
  c.fillText(label, W / 2, 460, W - 160);
  const k = Math.min(760 / img.width, 760 / img.height);
  c.drawImage(img, (W - img.width * k) / 2, 490, img.width * k, img.height * k);
  c.fillStyle = '#FFFFFF';
  c.font = '800 46px "Plus Jakarta Sans", sans-serif';
  c.fillText('Safar AI', W / 2, H - 100);
  return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error('rasm'))), 'image/png'));
}

/** true — ulashildi yoki yuklab olindi, false — foydalanuvchi bekor qildi. */
export async function shareStreak(days: number, label: string, still: string): Promise<boolean> {
  const file = new File([await streakCard(days, label, still)], `safar-${days}.png`, { type: 'image/png' });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Safar AI' });
      return true;
    } catch (e) {
      if ((e as Error).name === 'AbortError') return false;
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = file.name;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return true;
}
