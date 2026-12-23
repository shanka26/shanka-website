import pomonotoScreen from '../res/pomonotoMock.webp'
import guidedlyScreen from '../res/guidedlyMock.jpg'
import tradeDropScreen from '../res/tradeDropScreen.png'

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
