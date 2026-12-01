import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AuthProvider from './context/AuthContext';
import Menu from './components/Menu';
import RotaProtegida from './components/RotaProtegida';
import Login from './pages/Login';
import Produto from './pages/Produto';

function App() {

  return (
    <>
      <h1>Prática 17</h1>

      <AuthProvider>
        <BrowserRouter>
          <Menu />

          <Routes>

            <Route path="/produtos" element={
              <RotaProtegida>
                <Produto />
              </RotaProtegida>
            } />

            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Navigate to="/produtos" replace />} />
            <Route path="*" element={<Navigate to="/produtos" replace />} />

          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App