import './App.css'
import { Counter } from '../comp/Counter'
import Login from '../comp/Login'
import Exm from '../comp/Exm'
import { Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom';
function App() {
  return (
    <>


<Link to="/login">Go to Login</Link>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/example" element={<Exm />} />
        <Route path="/count" element={<Counter />} />
      </Routes>
    </>
  )
}

export default App
