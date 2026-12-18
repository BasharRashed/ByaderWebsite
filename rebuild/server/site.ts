import express from 'express'
import { readFile } from 'node:fs/promises'
import { createApi } from './api'
import type { Store } from './store'
const pages: Record<string, [string, string]> = {
  '/': [
    'البيدر، بيتٌ للمعرفة والحِرفة',
    'مساحة مجتمعية إبداعية للشباب والشابات في القدس، جبل الزيتون. تعرّف على حكايتنا ومساحاتنا وورش العمل.',
  ],
  '/contact': [
    'تواصل مع البيدر',
    'موقع البيدر في جبل الزيتون، الهاتف والبريد الإلكتروني وروابط التواصل.',
  ],
  '/workshops': [
    'ورش العمل في البيدر',
    'تعرّف على الورش القادمة في البيدر والمقاعد المتبقية واحجز مقعدك.',
  ],
  '/admin': ['إدارة البيدر', 'دخول فريق البيدر'],
}
export async function website(db: Store, production = true) {
  const app = express()
  app.disable('x-powered-by')
  app.use((_req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    })
    next()
  })
  app.use('/api', createApi(db))
  const vite = production
    ? null
    : await (await import('vite')).createServer({ server: { middlewareMode: true }, appType: 'custom' })
  if (vite) app.use(vite.middlewares)
  else
    app.use(
      express.static('dist', {
        index: false,
        redirect: false,
        setHeaders: (res, file) => {
          if (file.includes('assets'))
            res.setHeader('Cache-Control', 'public,max-age=31536000,immutable')
        },
      }),
    )
  app.get('/{*path}', async (req, res) => {
    const key = req.path.replace(/\/$/, '') || '/'
    const admin = key.toLowerCase() === '/admin'
    const detail = /^\/workshops\/[^/]+$/.test(key)
    const [title, description] =
      pages[key] ||
      (detail
        ? ['تفاصيل الورشة والحجز في البيدر', 'الموعد ومقدّم الورشة وتفاصيل الحجز في البيدر.']
        : ['الصفحة غير موجودة في البيدر', 'العودة إلى البيدر'])
    let html = await readFile(production ? 'dist/index.html' : 'index.html', 'utf8')
    if (vite) html = await vite.transformIndexHtml(req.originalUrl, html)
    if (admin) res.set('X-Robots-Tag', 'noindex, nofollow')
    res
      .status(pages[key] || detail ? 200 : 404)
      .type('html')
      .send(
        html
          .replace(
            '<title>البيدر</title>',
            '<title>' +
              title +
              '</title>' +
              (admin ? '<meta name="robots" content="noindex, nofollow">' : ''),
          )
          .replace('بيتٌ للمعرفة والحِرفة في القدس', description),
      )
  })
  return app
}
