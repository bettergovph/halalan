import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { chromium } from 'playwright'
import { loadEnv } from 'vite'

const { HALALAN_HOST } = loadEnv('production', process.cwd(), 'HALALAN_')
const baseURL = process.env.BASE_URL || 'http://' + (HALALAN_HOST || '127.0.0.1') + ':5169/'
let browser
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
})
after(async () => browser?.close())

async function openGuide(t) {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  t.after(async () => {
    await page.context().close()
    assert.deepEqual(errors, [])
  })
  page.setDefaultTimeout(5000)
  await page.goto(baseURL)
  await page.locator('.topic-card').first().waitFor()
  return page
}

async function goHome(page) {
  await page.locator('a[href="#guide"]:visible').first().click()
  await page.locator('.topic-card').first().waitFor()
}

test('Header and footer logos link to the Halalan homepage', async t => {
  const page = await openGuide(t)
  for (const area of ['header', 'footer']) {
    const logo = page.locator(area).getByRole('link', { name: 'BetterGov.ph', exact: true })
    assert.equal(await logo.getAttribute('href'), 'https://halalan.bettergov.ph/', area)
  }
})

test('Search opens a lesson that can be revisited with a direct link', async t => {
  const page = await openGuide(t)
  await page.locator('input[type="search"]').fill('SALN')
  const result = page.locator('a.result').first()
  const destination = new URL(await result.getAttribute('href'), page.url())
  assert.ok(destination.hash)
  await result.click()
  await page.waitForURL(destination.href)
  const lesson = page.locator('.lesson:visible').filter({ hasText: /SALN/i }).first()
  await lesson.waitFor()
  await page.reload()
  await lesson.waitFor()
  await goHome(page)
  assert.equal(await page.locator('input[type="checkbox"], textarea, #candidate').count(), 0)
})

const featuredTools = {
  dynasty: 'https://dynasties.bettergov.ph/',
  legislation: 'https://bills.juris.ph/',
  convictions: 'https://juris.ph/',
}

test('Searching for bills.juris.ph opens the legislation lesson', async t => {
  const page = await openGuide(t)
  await page.locator('input[type="search"]').fill('bills.juris.ph')
  await page.locator('a.result[href="#performance/legislation"]').click()
  await page.waitForURL(url => url.hash === '#performance/legislation')
  await page
    .locator(`#lesson-legislation.highlight a[href="${featuredTools.legislation}"]`)
    .waitFor()
})

test('On a phone, the sources shortcut jumps to government records', async t => {
  const page = await openGuide(t)
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(new URL('?lang=taglish#sources', baseURL).href)
  await page.locator('a[href="#sources/records"]').click()
  await page.waitForURL(url => url.hash === '#sources/records')
  const records = page.locator('[id="sources/records"]')
  await page.waitForFunction(() => document.activeElement?.id === 'sources/records')
  assert.ok(await records.evaluate(el => el.getBoundingClientRect().top < 80))
  assert.equal(await records.locator('.directory a').count(), 12)
  assert.equal(await page.evaluate(() => document.body.scrollWidth), 375)
})

const topics = {
  financial: 9,
  independence: 7,
  integrity: 8,
  performance: 10,
  openness: 10,
  campaign: 9,
  commitments: 8,
}

async function readGuide(page) {
  const cards = page.locator('.topic-card')
  await cards.first().waitFor()
  assert.equal(await cards.count(), 7)
  for (const url of Object.values(featuredTools)) {
    await page.locator(`main a[href="${url}"]`).first().waitFor()
  }
  const titles = []
  const lessons = []
  const examples = []
  for (const [id, count] of Object.entries(topics)) {
    await page.locator(`.topic-card[href="#${id}"]`).click()
    await page.waitForURL(url => url.hash === '#' + id)
    const rows = page.locator('.lesson:visible')
    await rows.first().waitFor()
    assert.equal(await rows.count(), count, id)
    titles.push(await page.locator('h1').innerText())
    examples.push(await page.locator('.example p').innerText())
    lessons.push(
      ...(await rows.evaluateAll(elements =>
        elements.map(element => ({
          id: element.id,
          text: element.innerText.trim(),
          links: [...element.querySelectorAll('a[href^="http"]')].map(link => link.href),
        }))
      ))
    )
    await goHome(page)
  }
  assert.equal(new Set(titles).size, 7)
  assert.equal(new Set(lessons.map(item => item.text)).size, 61)
  for (const [id, url] of Object.entries(featuredTools)) {
    const lesson = lessons.find(item => item.id === 'lesson-' + id)
    assert.ok(lesson?.links.includes(url), `Missing ${url} in ${id}`)
  }

  await page.locator('a[href="#sources"]:visible').first().click()
  const groups = page.locator('.resources .directory:visible')
  await groups.first().waitFor()
  assert.equal(await groups.count(), 2)
  const directory = []
  const descriptions = []
  for (const group of await groups.all()) {
    const links = await group.locator('a:visible').evaluateAll(elements =>
      elements.map(link => ({
        url: link.href,
        description: link.querySelector('p')?.innerText.trim(),
      }))
    )
    assert.equal(links.length, 12)
    for (const { url, description } of links) {
      assert.ok(description, `Missing description for ${url}`)
      directory.push(url)
      descriptions.push(description)
    }
  }
  assert.equal(new Set(directory).size, 24)
  for (const url of Object.values(featuredTools)) assert.ok(directory.includes(url), url)
  assert.ok(directory.every(url => new URL(url).protocol === 'https:'))
  assert.deepEqual(new Set(lessons.flatMap(item => item.links)), new Set(directory))
  await goHome(page)
  return { titles, lessons, examples, descriptions }
}

test('All seven topics have guidance and matching sources in English, Filipino, Taglish and Bisaya', async t => {
  const page = await openGuide(t)
  const english = await readGuide(page)
  for (const [language, code] of [
    ['fil', 'fil'],
    ['taglish', 'fil-x-taglish'],
    ['bisaya', 'ceb'],
  ]) {
    await page.locator('#language').selectOption(language)
    const lang = page.locator('html[lang="' + code + '"]')
    await lang.waitFor()
    await page.reload()
    await lang.waitFor()
    const localized = await readGuide(page)
    for (const [index, title] of english.titles.entries()) {
      assert.ok(title && localized.titles[index])
      assert.notEqual(title, localized.titles[index])
      assert.ok(localized.examples[index])
      assert.notEqual(english.examples[index], localized.examples[index])
    }
    for (const [index, description] of english.descriptions.entries()) {
      assert.notEqual(description, localized.descriptions[index])
    }
    for (const [index, item] of english.lessons.entries()) {
      const translated = localized.lessons[index]
      assert.deepEqual(item.links, translated.links)
      assert.ok(item.text && translated.text)
      assert.notEqual(item.text, translated.text)
    }
  }
})

test('All poster editions download in PDF and PNG format', async t => {
  const page = await openGuide(t)
  await page.getByRole('button', { name: 'Download poster' }).click()
  for (const edition of ['English', 'Taglish', 'Bisaya']) {
    await page.getByRole('dialog').getByRole('button', { name: edition }).click()
    for (const [name, signature] of [
      ['PDF', '%PDF-'],
      ['PNG', '\x89PNG'],
    ]) {
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('dialog').getByRole('link', { name }).click(),
      ])
      const suffix = edition === 'English' ? '' : '-' + edition.toLowerCase()
      assert.equal(
        download.suggestedFilename(),
        '2028-candidate-checklist' + suffix + '.' + name.toLowerCase()
      )
      const bytes = await readFile(await download.path())
      assert.equal(bytes.toString('latin1', 0, signature.length), signature)
    }
  }
})

test('Bisaya links, search, poster selection and saved preference work on a small phone', async t => {
  const page = await openGuide(t)
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto(new URL('?lang=bisaya', baseURL).href)
  await page.locator('html[lang="ceb"]').waitFor()
  await page.getByRole('heading', { name: 'Ilha ang mga kandidato' }).waitFor()
  assert.equal(await page.locator('#language').inputValue(), 'bisaya')
  assert.equal(
    await page.locator('.feature img').getAttribute('src'),
    '/poster-preview-bisaya.webp'
  )
  await page.getByRole('button', { name: 'Kuhaa ang poster' }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByRole('button', { name: 'Bisaya', pressed: true }).waitFor()
  assert.equal(
    await dialog.getByRole('link', { name: 'PDF nga i-print' }).getAttribute('href'),
    '/2028-candidate-checklist-bisaya.pdf'
  )
  assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth))
  await dialog.getByRole('button', { name: 'Isira' }).click()
  const search = page.getByRole('searchbox', { name: 'Pangita sa giya' })
  await search.fill('political dynasty')
  await page.locator('a.result[href="#independence/dynasty"]').waitFor()
  await search.fill('dinastiya')
  await page.locator('a.result[href="#independence/dynasty"]').click()
  await page.locator('#lesson-dynasty.highlight').waitFor()
  assert.equal(await page.evaluate(() => document.body.scrollWidth), 320)
  await page.goto(new URL('#verify', baseURL).href)
  await page.getByRole('heading', { name: 'Unsaon pagsusi sa usa ka pahayag' }).waitFor()
  assert.equal(await page.locator('.lesson').count(), 5)
  await page.goto(new URL('?lang=ceb#performance/legislation', baseURL).href)
  await page.locator('html[lang="ceb"] #lesson-legislation.highlight').waitFor()
  await page.locator('#language').selectOption('en')
  await page.locator('html[lang="en"] #lesson-legislation.highlight').waitFor()
  assert.equal(new URL(page.url()).hash, '#performance/legislation')
})

test('Taglish guide works on a phone, including claim verification and search', async t => {
  const page = await openGuide(t)
  await page.setViewportSize({ width: 375, height: 800 })
  await page.goto(new URL('?lang=taglish', baseURL).href)
  await page.getByText('Ano ang dapat i-check?').waitFor()
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.locator('nav a[href="#verify"]').click()
  await page.locator('.lesson').first().waitFor()
  assert.equal(await page.locator('.lesson').count(), 5)
  await page.locator('.back').click()
  await page.locator('input[type="search"]').fill('SALN')
  await page.locator('.result').first().click()
  await page.locator('.lesson.highlight').waitFor()
  assert.equal(await page.evaluate(() => document.body.scrollWidth), 375)
})
