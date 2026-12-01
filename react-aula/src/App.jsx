import { BrowserRouter, Routes, Route, } from 'react-router-dom';
import AuthProvider from './context/AuthContext';
import Menu from './components/Menu';
import Produto from './pages/Produto';
import Login from './pages/Login';

function App() {


  return (
    <>
      <h1>Prática 17</h1>

      <AuthProvider>
        <BrowserRouter>
          <Menu />

          <Routes>
            <Route path="/produtos" element={<Produto />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App