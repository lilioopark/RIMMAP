import React, { useState, type ChangeEvent } from 'react' 
import './App.css' 
import Header from './component/Header.tsx'
import NewMapPlannerPage from './pages/NewMapPlannerPage.tsx'
function App() {  
  return (
    <div className='relative container max-w-[1440px]'> 
      <Header/>
      <NewMapPlannerPage></NewMapPlannerPage>
    </div>
  )
}

export default App
