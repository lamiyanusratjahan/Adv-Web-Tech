import { useState } from 'react'
import './App.css'
import Home from './Home.tsx'
import Header from './Header.tsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header></Header>
      <Home></Home>
    
    </>
  );
}

export default App
