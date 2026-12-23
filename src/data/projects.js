import pomonotoScreen from '../res/pomonotoMock.webp'
import guidedlyScreen from '../res/guidedlyMock.jpg'
import tradeDropScreen from '../res/tradeDropScreen.png'
import unwineScreen from '../res/unwine_screenshot.png'
import freeCurrentScreen from '../res/freeCurrentScreen.jpg'
import propertyChickenScreen from '../res/propertyChickenScreen.jpg'
import littleGalleryScreen from '../res/littleGalleryScreen.jpg'

// Home page (agency landing): client and studio work, built fast with AI and finished by hand.
export const STUDIO_PROJECTS = [
  {
    title: 'Free Current',
    image: freeCurrentScreen,
    tags: ['Studio', 'AI-built', 'Supabase'],
    badges: ['Co-founder'],
    link: 'https://free-current.vercel.app/',
    description: 'A boutique studio crafting cinematic websites for identity-driven brands.',
  },
  {
    title: 'UnWine & Co',
    image: unwineScreen,
    tags: ['Client work', 'Design', 'AI-built'],
    link: 'https://unwineandco.com/',
    description: 'A wine lounge and bakery site built to turn atmosphere into reservations.',
  },
  {
    title: 'TradeDrop',
    image: tradeDropScreen,
    tags: ['Next.js', 'OCR', 'OpenAI'],
    link: 'https://trade-drop.vercel.app/',
    badge: 'Beta',
    description: 'Reads trades from screenshots with OCR and AI, then coaches you with insights.',
  },
  {
    title: 'Property Chicken',
    image: propertyChickenScreen,
    tags: ['Web app', 'JavaScript', 'Node.js'],
    link: 'https://property-management-eta-pink.vercel.app/',
    badge: 'Demo',
    description: 'A landlord workspace that puts rent, repairs and paperwork on one sunny dashboard.',
  },
  {
    title: 'Little Gallery',
    image: littleGalleryScreen,
    tags: ['Next.js', 'Postgres', 'Printify'],
    link: 'https://school-art.vercel.app/',
    badge: 'Demo',
    description: 'A school art shop where families turn their child’s artwork into prints, mugs and shirts.',
  },
]

// Résumé page (employer landing): products written by hand, end to end.
export const CODED_PROJECTS = [
  {
    title: 'TradeDrop',
    image: tradeDropScreen,
    stack: ['Next.js', 'TypeScript', 'OCR', 'OpenAI API'],
    link: 'https://trade-drop.vercel.app/',
    description: 'Trading journal that reads trades from screenshots and turns them into coaching.',
  },
  {
    title: 'Pomonoto',
    image: pomonotoScreen,
    stack: ['React', 'Django REST', 'Auth'],
    link: 'https://pomonoto.netlify.app/',
    code: 'https://github.com/Shanka26/Pomonoto_frontend',
    description: 'Pomodoro timer with a Django API, accounts, and notes that hide while you focus.',
  },
  {
    title: 'Guidedly',
    image: guidedlyScreen,
    stack: ['React', 'Web Speech API'],
    link: 'https://guidedly.netlify.app/',
    code: 'https://github.com/Shanka26/guided',
    description: 'Turns your own mantras into spoken, guided meditations in the browser.',
  },
]
