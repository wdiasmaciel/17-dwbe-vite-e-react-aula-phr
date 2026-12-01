import { BrowserRouter, Routes, Route, } from 'react-router-dom';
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

          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App