export type FurnitureCategory = {
  name: string
  description: string
  image: string
  tag: string
}

export const categories: FurnitureCategory[] = [
  { name: 'Beds', description: 'A restful centrepiece, crafted for the way you live.', image: 'photo-1505693416388-ac5ce068fe85', tag: 'Bedroom' },
  { name: 'Sofa Sets', description: 'Comfortable silhouettes made for good company.', image: 'photo-1555041469-a586c61ea9bc', tag: 'Living' },
  { name: 'Dining Tables', description: 'Gather around something made to bring you closer.', image: 'photo-1600210492486-724fe5c67fb0', tag: 'Dining' },
  { name: 'Wardrobes', description: 'Thoughtful storage with a beautifully finished feel.', image: 'photo-1631679706909-1844bbd07221', tag: 'Bedroom' },
  { name: 'Modular Furniture', description: 'Flexible, space-smart pieces for modern homes.', image: 'photo-1600607687939-ce8a6c25118c', tag: 'Living' },
  { name: 'TV Units', description: 'Bring a considered finish to your everyday spaces.', image: 'photo-1600210492493-0946911123ea', tag: 'Living' },
  { name: 'Office Furniture', description: 'A more inspiring setting for the work you do.', image: 'photo-1497366754035-f200968a6e72', tag: 'Office' },
  { name: 'Custom Furniture', description: 'Your idea, made personal by our skilled craftsmen.', image: 'photo-1600566753086-00f18fb6b3ea', tag: 'Custom' },
]

export type GalleryItem = { title: string; category: string; image: string }

export const galleryItems: GalleryItem[] = [
  { title: 'The Saanjh Bed', category: 'Bedroom', image: 'photo-1505693416388-ac5ce068fe85' },
  { title: 'Sunday Sofa', category: 'Living', image: 'photo-1555041469-a586c61ea9bc' },
  { title: 'Gather Dining', category: 'Dining', image: 'photo-1600210492486-724fe5c67fb0' },
  { title: 'Quiet Form Wardrobe', category: 'Bedroom', image: 'photo-1631679706909-1844bbd07221' },
  { title: 'Oak & Linen Living', category: 'Living', image: 'photo-1600607687939-ce8a6c25118c' },
  { title: 'The Reading Nook', category: 'Custom', image: 'photo-1600566753086-00f18fb6b3ea' },
  { title: 'Everyday Study', category: 'Custom', image: 'photo-1497366754035-f200968a6e72' },
  { title: 'Warm Welcome', category: 'Living', image: 'photo-1600210492493-0946911123ea' },
]

export const imageUrl = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

export const reviews = [
  { name: 'Sample customer', location: 'Serampore', rating: 5, quote: 'They understood exactly what we wanted for our new home. The finish on our dining table is beautiful, and the whole experience felt personal.', image: 'photo-1534528741775-53994a69daeb' },
  { name: 'Sample customer', location: 'Rishra', rating: 5, quote: 'Good craftsmanship, honest guidance and lovely attention to detail. Our custom wardrobe fits the room perfectly.', image: 'photo-1500648767791-00dcc994a43e' },
  { name: 'Sample customer', location: 'Uttarpara', rating: 5, quote: 'From choosing the design to delivery, everything was smooth. The sofa feels sturdy, comfortable and made with real care.', image: 'photo-1531123897727-8f129e1688ce' },
]

export const faqs = [
  { question: 'Can I request furniture in a custom size or design?', answer: 'Absolutely. Share your room measurements, reference images or a rough idea with us. We will talk through the design and recommend a practical solution.' },
  { question: 'Which areas do you serve?', answer: 'We welcome customers from Serampore and nearby areas including Hooghly, Chandannagar, Rishra and Uttarpara. Please get in touch to confirm delivery to your location.' },
  { question: 'How do I get a price estimate?', answer: 'Send us the furniture type, approximate size and finish you have in mind through the enquiry form or WhatsApp. We will follow up to understand the details before sharing an estimate.' },
  { question: 'Can I visit the showroom?', answer: 'We are located on Goswami Street, Serampore, near Serampore Railway Station. Contact us before your visit so we can help you find us and answer any questions.' },
]
