import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useSelector } from 'react-redux'
import AuthForm from './components/AuthForm'
import DevicesPage from './features/devices/DevicesPage'
import FanControls from './features/devices/FanControls'
import AppLayout from './components/AppLayout'

export default function App() {
  const accessToken = useSelector((s) => s.auth.accessToken)

  return (
    <Router>
      {!accessToken ? (
        <AuthForm />
      ) : (
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DevicesPage />} />
            <Route path="/devices/:deviceId" element={<FanControls />} />
          </Route>
        </Routes>
      )}
    </Router>
  )
}
