import React from 'react'
import { Route, Routes } from 'react-router-dom'
import RandomStr from '../RandomStr'
import TranslatorApp from './TranslatorApp'

function Router() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<TranslatorApp />} />
        <Route path='/generateStr'  element={<RandomStr />} />
      </Routes>
    </div>
  )
}

export default Router
