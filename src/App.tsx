import { useState } from 'react'
import LandingPage from './components/LandingPage'
import NewReport from './components/NewReport'
import TrackReport from './components/TrackReport'
import Login from './components/Login'
import AdminDashboard from './components/AdminDashboard'
import HowItWorks from './components/pages/HowItWorks'
import PrivacyPolicy from './components/pages/PrivacyPolicy'
import CodeOfEthics from './components/pages/CodeOfEthics'
import { type User } from './utils/reportsStore'
import './index.css'

export type Lang = 'pt' | 'en'

type PublicNavProps = {
  onNavigate: (page: string) => void
  user?: User | null
  onLogout?: () => void
  lang: Lang
  onLangChange: (lang: Lang) => void
}

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [lang, setLang] = useState<Lang>('pt')

  const handleNavigate = (page: string) => {
    if (page === 'track-report' && currentUser?.role === 'user') {
      setCurrentPage('user-dashboard')
      return
    }
    if (page === 'admin-dashboard' && currentUser?.role !== 'admin') {
      setCurrentPage('login')
      return
    }
    if (page === 'user-dashboard' && !currentUser) {
      setCurrentPage('login')
      return
    }
    setCurrentPage(page)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentPage('landing')
  }

  const publicProps: PublicNavProps = {
    onNavigate: handleNavigate,
    user: currentUser,
    onLogout: handleLogout,
    lang,
    onLangChange: setLang,
  }

  const renderPage = () => {
    const handleLoginSuccess = (user: User) => {
      setCurrentUser(user)
      if (user.role === 'admin') {
        setCurrentPage('admin-dashboard')
      } else {
        setCurrentPage('user-dashboard')
      }
    }

    switch (currentPage) {
      case 'landing':
        return <LandingPage {...publicProps} />

      case 'how-it-works':
        return <HowItWorks {...publicProps} />

      case 'privacy':
        return <PrivacyPolicy {...publicProps} />

      case 'code-of-ethics':
        return <CodeOfEthics {...publicProps} />

      case 'new-report':
        return (
          <NewReport
            onBack={() => setCurrentPage('landing')}
            userId={currentUser?.id}
          />
        )

      case 'track-report':
        return (
          <TrackReport
            key={currentUser?.id || 'track'}
            onBack={() => setCurrentPage('landing')}
            user={currentUser}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        )

      case 'user-dashboard':
        return (
          <TrackReport
            key={currentUser?.id || 'dashboard'}
            onBack={() => setCurrentPage('landing')}
            user={currentUser}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />
        )

      case 'login':
        return (
          <Login
            onLogin={handleLoginSuccess}
            onBack={() => setCurrentPage('landing')}
          />
        )

      case 'admin-dashboard':
        if (currentUser?.role !== 'admin') {
          return (
            <Login
              onLogin={handleLoginSuccess}
              onBack={() => setCurrentPage('landing')}
            />
          )
        }
        return <AdminDashboard onLogout={handleLogout} />

      default:
        return <LandingPage {...publicProps} />
    }
  }

  return (
    <div className="min-h-screen selection:bg-primary selection:text-white">
      {renderPage()}
    </div>
  )
}

export default App
