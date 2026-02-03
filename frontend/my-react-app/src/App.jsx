import {BrowserRouter as Router, Route, Routes, BrowserRouter} from 'react-router-dom';
import Register from './page/Register';
import Login from './page/Login';
import Home from './page/Home';



function App() {
 

  return (
    
    <BrowserRouter>
      <Routes>
        <Route path='/sign' element={<Register />} />
        <Route path='/' element={<Login />} />
        <Route path='/home' element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
