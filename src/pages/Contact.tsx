import { useState } from 'react'
import { useLang } from '../components/LanguageContext'

type Form = { name: string; email: string; phone: string; subject: string; message: string }
type Errors = Partial<Record<keyof Form, string>>

export default function Contact() {
  const { lang, t } = useLang()
  const labels =
    lang === 'fa'
      ? {
          phone: 'شماره تماس',
          subject: 'موضوع (اختیاری)',
          nameReq: 'لطفاً نام خود را وارد کنید.',
          emailReq: 'لطفاً ایمیل خود را وارد کنید.',
          emailInvalid: 'فرمت ایمیل معتبر نیست (مثال: name@example.com).',
          phoneReq: 'لطفاً شماره تماس را وارد کنید.',
          phoneInvalid: 'شماره تماس معتبر نیست. از ارقام و در صورت نیاز + یا 0 در ابتدا استفاده کنید.',
          messageReq: 'لطفاً متن پیام را وارد کنید.',
          success:
            'ارسال نمایشی با موفقیت انجام شد. اطلاعات شما فقط در کنسول مرورگر ثبت شده و هیچ ایمیل واقعی ارسال نمی‌شود (نسخه دمو).',
          sending: 'در حال ارسال...',
          fixErrors: 'لطفاً خطاهای مشخص‌شده را برطرف کنید.',
          note: 'این فرم در نسخه دمو به‌صورت فرانت‌اند کار می‌کند و ایمیل واقعی ارسال نمی‌کند.',
        }
      : {
          phone: 'Phone number',
          subject: 'Subject (optional)',
          nameReq: 'Please enter your name.',
          emailReq: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address (e.g. name@example.com).',
          phoneReq: 'Please enter your phone number.',
          phoneInvalid: 'Please enter a valid phone number (digits, optionally starting with + or 0).',
          messageReq: 'Please enter your message.',
          success:
            'Demo submission received. Your information was logged to the browser console only and no real email was sent (demo version).',
          sending: 'Sending...',
          fixErrors: 'Please fix the highlighted fields.',
          note: 'This form runs in frontend demo mode and does not send real emails.',
        }

  const [form, setForm] = useState<Form>({ name: '', email: '', phone: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [submitError, setSubmitError] = useState('')

  const validate = (values: Form): Errors => {
    const e: Errors = {}
    if (!values.name.trim()) e.name = labels.nameReq
    if (!values.email.trim()) e.email = labels.emailReq
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) e.email = labels.emailInvalid
    if (!values.phone.trim()) e.phone = labels.phoneReq
    else if (!/^\+?[0-9\s\-()]{7,20}$/.test(values.phone.trim())) e.phone = labels.phoneInvalid
    if (!values.message.trim()) e.message = labels.messageReq
    return e
  }

  const setField = (key: keyof Form, value: string) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev, [key]: undefined }
      return next
    })
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (loading) return
    setSuccess('')
    setSubmitError('')
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitError(labels.fixErrors)
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      subject: form.subject.trim() || null,
      message: form.message.trim(),
      submittedAt: new Date().toISOString(),
      mode: 'frontend-demo',
    }
    console.log('Contact form demo submission:', payload)
    setLoading(false)
    setSuccess(labels.success)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    setErrors({})
  }

  const fieldClass = (key: keyof Form) =>
    `mt-2 w-full rounded-xl border px-4 py-3 text-white outline-none placeholder:text-white/40 transition ${
      errors[key] ? 'border-red-500 bg-red-500/5' : 'border-white/15 bg-white/10 focus:border-emerald-400/40'
    }`

  return (
    <main className="page-container pb-16 pt-40 sm:pt-44">
      <span className="text-sm font-semibold text-[#c6c7c4]">{t.contactPage.kicker}</span>
      <h1 className="mt-2 text-3xl font-extrabold text-[#c6c7c4] sm:text-4xl">{t.contactPage.title}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c6c7c4] ">{t.contactPage.desc}</p>
      <form className="mt-8 max-w-2xl rounded-[2rem] border border-white/10 bg-[var(--card-bg)] p-6 text-white sm:p-8" onSubmit={onSubmit} noValidate>
        {success && (
          <div className="mb-5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">
            {success}
          </div>
        )}
        {submitError && (
          <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {submitError}
          </div>
        )}
        <p className="mb-5 text-xs text-white/55">{labels.note}</p>

        <label className="block text-sm">
          {t.contactPage.name}
          <input
            value={form.name}
            onChange={(e) => setField('name', e.target.value)}
            className={fieldClass('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'err-name' : undefined}
          />
          {errors.name && <span id="err-name" className="mt-1 block text-xs text-red-300">{errors.name}</span>}
        </label>

        <label className="mt-4 block text-sm">
          {t.contactPage.email}
          <input
            type="email"
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
            className={fieldClass('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'err-email' : undefined}
          />
          {errors.email && <span id="err-email" className="mt-1 block text-xs text-red-300">{errors.email}</span>}
        </label>

        <label className="mt-4 block text-sm">
          {labels.phone}
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setField('phone', e.target.value)}
            className={fieldClass('phone')}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
          />
          {errors.phone && <span id="err-phone" className="mt-1 block text-xs text-red-300">{errors.phone}</span>}
        </label>

        <label className="mt-4 block text-sm">
          {labels.subject}
          <input
            value={form.subject}
            onChange={(e) => setField('subject', e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none transition focus:border-emerald-400/40"
          />
        </label>

        <label className="mt-4 block text-sm">
          {t.contactPage.message}
          <textarea
            rows={5}
            value={form.message}
            onChange={(e) => setField('message', e.target.value)}
            className={fieldClass('message')}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'err-message' : undefined}
          />
          {errors.message && <span id="err-message" className="mt-1 block text-xs text-red-300">{errors.message}</span>}
        </label>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? labels.sending : t.contactPage.send}
        </button>
      </form>
    </main>
  )
}
