import { createRoot } from 'react-dom/client'
import 'aos/dist/aos.css'
import './index.css'
import App from './App'
import Admin from './Admin'
import ThemePicker from './components/ThemePicker'

// The admin page lives at /#admin.
const admin = location.hash === '#admin'
addEventListener('hashchange', () => (location.hash === '#admin') !== admin && location.reload())

createRoot(document.getElementById('root')).render(admin
  ? <><div className="flex justify-end px-5 pt-3"><ThemePicker /></div><Admin /></>
  : <App />)
