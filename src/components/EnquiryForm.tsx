import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { useForm } from 'react-hook-form'
import { FiCheck, FiLoader, FiSend } from 'react-icons/fi'

type Enquiry = { name: string; phone: string; email: string; requirement: string; message: string }

const whatsappUrl = () => {
  const text = encodeURIComponent('Hello S S Furniture, I would like to discuss a custom furniture enquiry.')
  const number = (import.meta.env.VITE_WHATSAPP_NUMBER || '+919330844862').replace(/\D/g, '')
  return `https://wa.me/${number}?text=${text}`
}

export default function EnquiryForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Enquiry>()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const onSubmit = async (data: Enquiry) => {
    const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } = import.meta.env
    if (!VITE_EMAILJS_SERVICE_ID || !VITE_EMAILJS_TEMPLATE_ID || !VITE_EMAILJS_PUBLIC_KEY) {
      setStatus('error')
      return
    }
    setStatus('sending')
    try {
      await emailjs.send(VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, {
        from_name: data.name,
        phone: data.phone,
        reply_to: data.email,
        requirement: data.requirement,
        message: data.message,
      }, { publicKey: VITE_EMAILJS_PUBLIC_KEY })
      setStatus('success')
      reset()
    } catch (error) {
      console.error('Unable to send furniture enquiry:', error)
      setStatus('error')
    }
  }

  return (
    <div className="form-panel">
      {status === 'success' ? <div className="form-feedback success" role="status"><span><FiCheck /></span><h3>Thank you for reaching out.</h3><p>Your enquiry is on its way. We’ll be in touch soon.</p><button className="text-link mt-5" onClick={() => setStatus('idle')}>Send another enquiry ↗</button></div> :
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-row">
            <label>Your name<input placeholder="e.g. Ananya Dey" {...register('name', { required: 'Please enter your name.' })} />{errors.name && <small>{errors.name.message}</small>}</label>
            <label>Mobile number<input type="tel" placeholder="+91 00000 00000" {...register('phone', { required: 'Please enter a mobile number.', pattern: { value: /^[+()\-\s\d]{8,18}$/, message: 'Please enter a valid mobile number.' } })} />{errors.phone && <small>{errors.phone.message}</small>}</label>
          </div>
          <div className="form-row">
            <label>Email address <span className="optional">(optional)</span><input type="email" placeholder="you@example.com" {...register('email', { pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Please enter a valid email address.' } })} />{errors.email && <small>{errors.email.message}</small>}</label>
            <label>What are you looking for?<select defaultValue="" {...register('requirement', { required: 'Please choose a furniture type.' })}><option value="" disabled>Select a category</option><option>Bed / Bedroom furniture</option><option>Sofa / Living room furniture</option><option>Dining furniture</option><option>Wardrobe / Storage</option><option>Office furniture</option><option>Custom furniture</option><option>Something else</option></select>{errors.requirement && <small>{errors.requirement.message}</small>}</label>
          </div>
          <label>A little about your project<textarea rows={4} placeholder="Share your idea, preferred size, finish or anything else we should know..." {...register('message', { required: 'Please tell us a little about your project.', minLength: { value: 10, message: 'Please add a little more detail.' } })} />{errors.message && <small>{errors.message.message}</small>}</label>
          {status === 'error' && <p role="alert" className="form-error">We couldn’t send your enquiry. Please try WhatsApp, or check the EmailJS configuration.</p>}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="submit" disabled={status === 'sending'} className="button button-dark flex-1 justify-center">{status === 'sending' ? <><FiLoader className="animate-spin" /> Sending...</> : <><FiSend /> Send enquiry <span>↗</span></>}</button>
            <a className="button button-outline flex-1 justify-center" href={whatsappUrl()} target="_blank" rel="noreferrer">WhatsApp instead <span>↗</span></a>
          </div>
          <p className="privacy-note">Your details are only used to respond to your enquiry.</p>
        </form>}
    </div>
  )
}
