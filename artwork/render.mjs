import { chromium } from 'playwright'
import QRCode from 'qrcode'
import sharp from 'sharp'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  Banknote,
  Network,
  Scale,
  ChartNoAxesCombined,
  Landmark,
  Megaphone,
  Handshake,
} from 'lucide-react'

const icons = [Banknote, Network, Scale, ChartNoAxesCombined, Landmark, Megaphone, Handshake].map(
  svg => renderToStaticMarkup(createElement(svg, { size: 39, strokeWidth: 2 }))
)
const editions = ['english', 'taglish', 'bisaya']
const requested = process.argv[2]
if (requested && !editions.includes(requested)) {
  throw new Error('Choose a poster edition from ' + editions.join(', '))
}
if (!requested) {
  await sharp('artwork/ballot.png').webp({ quality: 90 }).toFile('public/ballot.webp')
  await sharp('artwork/topics.png').webp({ quality: 90 }).toFile('public/topics.webp')
}
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  for (const edition of requested ? [requested] : editions) {
    const html = edition === 'english' ? 'poster.html' : edition + '.html'
    const suffix = edition === 'english' ? '' : '-' + edition
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1800 },
      deviceScaleFactor: 2,
    })
    await page.goto(new URL(html, import.meta.url).href)
    const qr = await QRCode.toString(await page.locator('footer a').getAttribute('href'), {
      type: 'svg',
      margin: 4,
      errorCorrectionLevel: 'M',
      color: { dark: '#101f40' },
    })
    await page.evaluate(
      async ({ icons, qr }) => {
        document.getElementById('qr').src =
          'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(qr)
        document
          .querySelectorAll('h2')
          .forEach((el, i) =>
            el.insertAdjacentHTML('afterbegin', '<span class="icon">' + icons[i] + '</span>')
          )
        await Promise.all([...document.images].map(image => image.decode()))
        await document.fonts.ready
        if (!document.fonts.check('500 28px Inter') || document.body.scrollHeight > 1800) {
          throw new Error('Check poster fonts and layout before exporting.')
        }
      },
      { icons, qr }
    )
    const file = 'public/2028-candidate-checklist' + suffix
    const png = await page.screenshot()
    await sharp(png)
      .png({ compressionLevel: 9 })
      .toFile(file + '.png')
    await sharp(png)
      .resize(680)
      .webp({ quality: 90 })
      .toFile('public/poster-preview' + suffix + '.webp')
    await page.pdf({
      path: file + '.pdf',
      preferCSSPageSize: true,
      printBackground: true,
      tagged: true,
    })
    if (edition !== 'english') continue
    await page.evaluate(() => {
      document.body.className = 'social'
    })
    await page.setViewportSize({ width: 1200, height: 630 })
    await page.screenshot({ path: 'public/halalan-2028.jpg', quality: 92, scale: 'css' })
  }
} finally {
  await browser.close()
}
