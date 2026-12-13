const { app, BrowserWindow } = require('electron')
const path = require('path')
const fs = require('fs')

app.disableHardwareAcceleration()

process.on('unhandledRejection', (error) => {
  console.log('UNHANDLED', String(error).slice(0, 200))
})

const jobs = [
  { file: 'cover.html', out: 'cover-630x500.png', w: 630, h: 500 },
  { file: 'shot-desktop.html', out: 'shot-1-desktop-1280x720.png', w: 1280, h: 720 },
  { file: 'shot-closeup.html', out: 'shot-2-closeup-1280x720.png', w: 1280, h: 720 },
  { file: 'icon.html', out: 'icon-512.png', w: 512, h: 512 }
]

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 630,
    height: 500,
    useContentSize: true,
    show: false,
    frame: false,
    backgroundColor: '#080e18'
  })

  win.webContents.on('did-fail-load', (_event, code, description, url) => {
    console.log('did-fail-load', code, description, url.slice(-40))
  })

  for (const job of jobs) {
    win.setContentSize(job.w, job.h)
    try {
      await win.loadFile(path.join(__dirname, job.file))
      await new Promise((resolve) => setTimeout(resolve, 1400))
      const image = await win.webContents.capturePage()
      fs.writeFileSync(path.join(__dirname, job.out), image.toPNG())
      console.log('wrote', job.out, JSON.stringify(image.getSize()))
    } catch (error) {
      console.log('FAILED', job.file, String(error).slice(0, 160))
    }
  }

  app.quit()
})
