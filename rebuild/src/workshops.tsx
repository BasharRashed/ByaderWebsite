import { useState, type FormEvent } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowUpLeft, ArrowRight, CalendarDays, Clock, Users, Check, X, UserRound } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import { Dialog, external, group } from './common'
import { useWorkshops, api } from './api'
import { date, hour, type Workshop } from './model'

function Availability({ w }: { w: Workshop }) {
  return (
    <span className="inline">
      <Users size={18} />
      {w.completed
        ? 'ورشة منتهية'
        : w.remaining
          ? 'المتبقي ' + w.remaining
          : 'اكتمل العدد · المتبقي 0'}{' '}
      · السعة {w.capacity}
    </span>
  )
}
function Load({ error, retry }: { error?: string; retry: () => void }) {
  return (
    <div role="status">
      {error ? (
        <>
          <p>{error}</p>
          <button className="btn" onClick={retry}>
            حاول مجددًا
          </button>
        </>
      ) : (
        'جارٍ تحميل الورش…'
      )}
    </div>
  )
}
export function WorkshopList({ rows, error, retry }: ReturnType<typeof useWorkshops>) {
  if (!rows) return <Load error={error} retry={retry} />
  if (!rows.length)
    return (
      <div className="empty">
        <div>
          <h3>ما في ورش قادمة حالياً</h3>
          <p>انضم لمجموعة البيدر لتعرف عن الورش الجديدة أول بأول.</p>
          <a className="btn" href={group} {...external}>
            <FaWhatsapp />
            انضم لمجموعة الواتساب <ArrowUpLeft size={18} />
          </a>
        </div>
        <img loading="lazy" src="/media/about-community720.webp" alt="ورشة تنسيق الزهور في البيدر" />
      </div>
    )
  return (
    <div className="cards">
      {rows.map((w) => (
        <Link className="card" to="/workshops/$slug" params={{ slug: w.slug }} key={w.id}>
          <div className="cover">
            <img src={w.image} loading="lazy" alt="" />
            <span>{w.category}</span>
          </div>
          <div className="inline">
            <CalendarDays size={17} />
            {date(w.day)} · {hour(w.time)}
          </div>
          <h3>{w.title}</h3>
          <p>{w.excerpt}</p>
          <div className="split">
            <Availability w={w} />
            <ArrowUpLeft />
          </div>
        </Link>
      ))}
    </div>
  )
}
export function Listing() {
  const state = useWorkshops(),
    [filter, set] = useState('')
  const categories = [...new Set(state.rows?.map((w) => w.category))]
  const current = categories.includes(filter) ? filter : ''
  return (
    <main className="wrap page">
      <h1>ورش العمل</h1>
      {categories.length > 1 && (
        <div className="row filters">
          {['', ...categories].map((c) => (
            <button key={c} className="chip" aria-pressed={current === c} onClick={() => set(c)}>
              {c || 'الكل'}
            </button>
          ))}
        </div>
      )}
      <WorkshopList {...state} rows={state.rows?.filter((w) => !current || current === w.category)} />
    </main>
  )
}
export function PersonFields({ value }: { value?: { name: string; phone: string; email: string } }) {
  return (
    <>
      <label>
        الاسم الكامل
        <input
          name="name"
          autoComplete="name"
          defaultValue={value?.name}
          required
          minLength={2}
          maxLength={100}
        />
      </label>
      <label>
        رقم الهاتف
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          dir="ltr"
          defaultValue={value?.phone}
          required
          minLength={7}
          maxLength={30}
        />
      </label>
      <label>
        البريد الإلكتروني
        <input
          type="email"
          name="email"
          autoComplete="email"
          dir="ltr"
          defaultValue={value?.email}
          required
          maxLength={255}
        />
      </label>
    </>
  )
}
function Book({ w, refresh }: { w: Workshop; refresh: () => void }) {
  const [result, set] = useState<{ ok: boolean; text: string }>(),
    [busy, pending] = useState(false)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    pending(true)
    try {
      await api('book', {
        ...Object.fromEntries(data),
        workshop_id: w.id,
        subscribed: data.has('subscribed'),
      })
      form.reset()
      set({ ok: true, text: 'وصلنا حجزك، وفريق البيدر رح يتواصل معك قريباً.' })
    } catch (err) {
      set({ ok: false, text: (err as Error).message })
    } finally {
      pending(false)
    }
  }
  function close() {
    const update = result?.ok || result?.text.includes('اكتمل') || result?.text.includes('انتهت')
    set(undefined)
    if (update) refresh()
  }
  return (
    <form className="paper form" onSubmit={submit}>
      <h2>{w.completed ? 'ورشة منتهية' : w.remaining ? 'احجز مقعدك' : 'اكتمل العدد'}</h2>
      <Availability w={w} />
      {!w.completed && w.remaining > 0 ? (
        <>
          <PersonFields />
          <label className="check">
            <input type="checkbox" name="subscribed" />
            أرغب بتلقّي أخبار البيدر والورش الجديدة عبر الهاتف أو البريد الإلكتروني
          </label>
          <button className="btn gold" disabled={busy}>
            {busy ? 'جارٍ الحجز…' : 'تأكيد الحجز'}
            <ArrowUpLeft />
          </button>
        </>
      ) : (
        <Link className="underline" to="/workshops">
          تصفّح الورش القادمة
        </Link>
      )}
      {result && (
        <Dialog title={result.ok ? 'تم الحجز' : 'تعذّر الحجز'} close={close}>
          <div className={'result ' + (result.ok ? 'yes' : 'no')}>{result.ok ? <Check /> : <X />}</div>
          <p>{result.text}</p>
          <button type="button" className="btn" onClick={close}>
            حسناً
          </button>
        </Dialog>
      )}
    </form>
  )
}
export function Detail({ slug }: { slug: string }) {
  const { rows, error, retry } = useWorkshops(slug)
  const w = rows?.[0]
  return (
    <main className="page wrap">
      <Link className="inline underline" to="/workshops">
        <ArrowRight size={18} />
        كل الورش
      </Link>
      {!rows ? (
        <Load error={error} retry={retry} />
      ) : !w ? (
        <h1>الورشة غير موجودة</h1>
      ) : (
        <div className="detail">
          <article>
            <h1>{w.title}</h1>
            <div className="row facts">
              <span>
                <CalendarDays />
                {date(w.day)}
              </span>
              <span>
                <Clock />
                {hour(w.time)} إلى {hour(w.duration)}
              </span>
              <span>
                <UserRound />
                مقدّم العرض · {w.host}
              </span>
            </div>
            <img src={w.image} alt={w.category} />
            <p>{w.description}</p>
          </article>
          <Book key={w.id} w={w} refresh={retry} />
        </div>
      )}
    </main>
  )
}
