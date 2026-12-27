import { useState } from 'react'
import { Button } from './ui'
import { call, field } from '../api'

export default function ContactForm() {
  const [state, setState] = useState({ busy: false, note: '' })
  const send = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setState({ busy: true, note: '' })
    try {
      await call('contact', Object.fromEntries(new FormData(form)))
      form.reset()
      setState({ busy: false, note: 'Message sent. Thank you!' })
    } catch (err) {
      setState({ busy: false, note: `${err.message} You can also email me at the address above.` })
    }
  }
  return (
    <form onSubmit={send} className="mt-8 grid max-w-xl gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <input className={field} name="name" placeholder="Your name" aria-label="Your name" required maxLength={80} autoComplete="name" />
        <input className={field} name="email" type="email" placeholder="Your email" aria-label="Your email" required maxLength={120} autoComplete="email" />
      </div>
      <textarea className={field} name="message" rows={4} placeholder="What do you want to build?" aria-label="Message" required maxLength={2000} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={state.busy}>{state.busy ? 'Sending…' : 'Send message'}</Button>
        <p role="status" className="text-sm text-muted">{state.note}</p>
      </div>
    </form>
  )
}
