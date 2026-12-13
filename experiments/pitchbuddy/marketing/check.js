const { app, BrowserWindow } = require('electron')
const path = require('path')

app.disableHardwareAcceleration()

const jobs = [
  { file: 'cover.html', w: 630, h: 500, sel: ['.left', 'h1', '.tag', '.chips', '.right', '.widget', '.label', '.corner'] },
  { file: 'shot-desktop.html', w: 1280, h: 720, sel: ['.browser', '.widget-zone', '.widget', '.caption', '.pin-tag', '.taskbar'] },
  { file: 'shot-closeup.html', w: 1280, h: 720, sel: ['.headline', '.widget-zone', '.widget', '.notes', '.foot'] },
  { file: 'icon.html', w: 512, h: 512, sel: ['.mark', '.ring', '.glove', '.ball', '.ground'] }
]

app.whenReady().then(async () => {
  const win = new BrowserWindow({ width: 630, height: 500, useContentSize: true, show: false, frame: false })

  for (const job of jobs) {
    win.setContentSize(job.w, job.h)
    await win.loadFile(path.join(__dirname, job.file))
    await new Promise((resolve) => setTimeout(resolve, 700))
    const result = await win.webContents.executeJavaScript(`(() => {
      const rects = {};
      for (const sel of ${JSON.stringify(job.sel)}) {
        const el = document.querySelector(sel);
        if (!el) { rects[sel] = 'MISSING'; continue; }
        const r = el.getBoundingClientRect();
        rects[sel] = [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
      }
      return {
        rects,
        scroll: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
        overflowX: [...document.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > ${job.w} + 1 || e.getBoundingClientRect().left < -1).map(e => e.className || e.tagName).slice(0, 8)
      };
    })()`)
    console.log('==', job.file, JSON.stringify(result))
  }

  app.quit()
})
