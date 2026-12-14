import visitors from './visitors.json'
export { visitors }

export const nav = [
  { label: 'Home', href: '/', end: true },
  { label: 'About Nadi', href: '/about-nadi' },
  { label: 'Online Prediction', href: '/online-prediction' },
  { label: 'Kandams', href: '/kandams' },
  { label: 'Leaf Searching', href: '/leaf-searching' },
  { label: 'History', href: '/history' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Videos', href: '/videos' },
  {
    label: 'More Info',
    children: [
      { label: 'About Rishis', href: '/about-rishis' },
      { label: 'Online Payment', href: '/online-payment' },
      { label: 'Other Services', href: '/other-services' },
      { label: 'Poojas & Yantras', href: '/poojas-yantras' },
      { label: 'Hommam & Remedy', href: '/hommam-remedy' },
    ],
  },
  { label: 'Contact', href: '/contact' },
]

export const slides = ['/img/slide2.jpg', '/img/slide1.jpg']

export const team = [
  { img: '/img/001.jpg', name: 'Sri Samy Sachithanantham', role: ['Great Grand Father'] },
  { img: '/img/002.jpg', name: 'Sri Arul Siva Arumugam', role: ['Grand Father'] },
  { img: '/img/sivasamy-pic.png', name: 'Guruji A.Sivasamy M.A, Ph.D', role: ['Father'] },
  { img: '/img/iswariya.jpg', name: 'Sri. Iswariya sivasamy M.Sc', role: ['Cheif Advisor', '(D/O A.Sivasamy)'] },
]

export const about = [
  'Welcome to the Sri agathiya siva nadi. This is presented by Sri.Iswariya Sivasamy daughter of the popular Guruji.A.Sivasamy Arumugam of Srimahasiva Nadi Astrology Vaitheshwaran koil. Her family is involving in this nadi prediction field for more than 250 yrs. We can take the pride in saying this center is the oldest nadi astrological center in the world and most well known through out the world. She is now in the 5th generation of this divine service to blessed people all over the globe. After carrying on this service from our forefathers.',
  'Nadi astrology is the treasure of Indian country. Every body in this world likes to know their prediction accurately. That accurate can only be got by this nadi astrology.',
  'Her family only reading this nadi astrology predictions in a accurate way, since all the predictions have been written thousands of years back by the ancient maharishis and guru’s in the palm leaves. it suits for all countries of the world. using the modern reach of knowledge through the internet, we are now bringing this services for the benefit of people around The globe.',
  '“come ! let us know more things in the peculiar nadi astrology”',
]

export const services = [
  { img: '/img/s1.png', title: 'Nadi Astrology', href: '/about-nadi', glyph: '☉' },
  { img: '/img/s2.png', title: 'Gem Astrology', href: '/other-services', glyph: '☽' },
  { img: '/img/s3.png', title: 'Vedic Astrology', href: '/other-services', glyph: '♂' },
  { img: '/img/s4.png', title: 'Numerology', href: '/other-services', glyph: '☿' },
  { img: '/img/s5.png', title: 'Poojas', href: '/poojas-yantras', glyph: '♃' },
  { img: '/img/s6.png', title: 'Yantras', href: '/poojas-yantras', glyph: '♀' },
  { img: '/img/s7.png', title: 'Statues', href: '/poojas-yantras', glyph: '♄' },
]

export const testimonials = [
  { q: 'Great experience ..! I had got one already in 2003 and all seems to be coming true. So I visited again to gain further insights.', n: 'Dhaval' },
  { q: 'I have come here from 1987 onwards about 40 times always finding it rewarding, helpful in chatting future plus and many times getting several surprising accuracies', n: 'Dr.Aravind Babu, Gachi Kuda' },
  { q: 'It has been a great wonderful experience for me. Now I have better clarity of my life, about what to do to benefit myself and what to avoid. I will definitely recommend my friends to visit guruji atleast once in a lifetime.', n: 'Naveen Krishnan' },
  { q: 'I am completely satisfied when I got my Nadi Astrology from this centre. I felt surprise when I got the details about my family members. I am having confidence that My future will be bright and prosperous.', n: 'M.Meenakshi Sundaram' },
]

export const quickLinks = [
  ['Home', ''], ['About Nadi', 'about-nadi'], ['Online Prediction', 'online-prediction'], ['Gallery', 'gallery'],
  ['Videos', 'videos'], ['Contact', 'contact'], ['Tamil Version', 'tamil-version'], ['Telugu Version', 'telugu-version'],
  ['kannada Version', 'kannada-version'], ['Hindi Version', 'hindi-version'],
].map(([label, p]) => ({ label, href: '/' + p }))

export const countries = ['Canada', 'Russia', 'UK', 'USA', 'UAE', 'Malaysia', 'China', 'Hong Kong', 'Australia', 'Singapore', 'Italy', 'Brazil', 'Germany', 'France', 'Japan', 'New Zealand']

// One WhatsApp number for the floating icon and the message form.
export const WA_NUMBER = '919443828187'
