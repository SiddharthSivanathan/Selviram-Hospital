import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle2 } from 'lucide-react'

export default function ContactForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    time: 'Morning',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', phone: '', email: '', time: 'Morning', message: '' })
  }

  const field =
    'w-full bg-ivory rounded-2xl border border-black/[0.06] px-5 py-4 text-ink placeholder:text-ink/35 focus:outline-none focus:border-primary/40 focus:bg-white transition-all'

  return (
    <form onSubmit={onSubmit} className="space-y-4 relative">
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-2 bg-primary/5 border border-primary/20 text-primary rounded-2xl px-5 py-4"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-sm">
              Thank you. We'll reach out within a few hours.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid sm:grid-cols-2 gap-4">
        <input
          required
          name="name"
          value={form.name}
          onChange={onChange}
          placeholder="Your full name"
          className={field}
        />
        <input
          required
          type="tel"
          name="phone"
          value={form.phone}
          onChange={onChange}
          placeholder="Phone number"
          className={field}
        />
      </div>
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={onChange}
        placeholder="Email (optional)"
        className={field}
      />
      <div className="grid sm:grid-cols-2 gap-4">
        <select
          name="time"
          value={form.time}
          onChange={onChange}
          className={field}
        >
          <option>Morning</option>
          <option>Afternoon</option>
          <option>Evening</option>
          <option>Anytime</option>
        </select>
        <input
          name="service"
          placeholder="Service of interest"
          onChange={onChange}
          className={field}
        />
      </div>
      <textarea
        name="message"
        rows={4}
        value={form.message}
        onChange={onChange}
        placeholder="Tell us a little about your situation..."
        className={field + ' resize-none'}
      />
      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send Enquiry
        <Send className="w-4 h-4" />
      </button>
      <p className="text-xs text-ink/45 leading-relaxed pt-2">
        Your details are confidential and will only be used by our care team to
        respond to your enquiry.
      </p>
    </form>
  )
}
