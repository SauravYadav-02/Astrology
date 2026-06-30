import React from 'react'
import Navbar from './components/Navbar'
import AppRoutes from './routes/AppRoutes'
const App = () => {
  return (
    <>
    <div className='bg-[var(--custom-cream)]'>
        <AppRoutes/>
    </div>
   </>
  )
}

export default App