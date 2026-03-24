import { Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import { GlobalStyles } from './styles/globalStyles'
import { OnboardingScreen } from './pages/onBoarding/OnBoardingComponent'
import { HomeComponent } from './pages/home/HomeComponent'
import { ChatScreen } from './pages/chat/ChattingComponent'

GlobalStyles()
function App() {
  const navigate = useNavigate()
  const routes = {
    home: '/home',
    chat: '/chat',
    mood: '/mood',
  }
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<OnboardingScreen onStart={() => navigate('/home')} />}
        />
        <Route
          path="/home"
          element={<HomeComponent onNav={(s) => navigate(routes[s])} />}
        />
        <Route
          path="/chat"
          element={<ChatScreen onNav={(s) => navigate(routes[s])} />}
        />
      </Routes>
    </>
  )
}

export default App
