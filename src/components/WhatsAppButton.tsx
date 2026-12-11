import { FiMessageCircle } from 'react-icons/fi'

const message = encodeURIComponent('Hello S S Furniture, I would like to know more about your furniture.')
const configuredNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '+919330844862'
const whatsappUrl = `https://wa.me/${configuredNumber.replace(/\D/g, '')}?text=${message}`

export default function WhatsAppButton() {
  return <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with S S Furniture on WhatsApp"><FiMessageCircle /><span className="whatsapp-tooltip">Let’s talk furniture</span></a>
}
