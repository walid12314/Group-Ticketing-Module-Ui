import React from 'react'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Navigation from './Pages/Navigation/Navigation'
import Home from './Pages/Home'
import UmrahGroups from './Pages/UmrahGroups'
import UaeGroups from './Pages/UaeGroups'
import KsaGroups from './Pages/KsaGroups'
import QatarGroups from './Pages/QatarGroups'
import UkGroups from './Pages/UkGroups'
import MuscatGroup from './Pages/MuscatGroup'
import BahrainGroups from './Pages/BahrainGroups'
import Login from './Pages/Auth/Login'

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<Navigation />}>
        <Route path='/' element={<Home />} />
        <Route path='/umrah-groups' element={<UmrahGroups />} />
        <Route path='/uae-groups' element={<UaeGroups />} />
        <Route path='/ksa-groups' element={<KsaGroups />} />
        <Route path='/qatar-groups' element={<QatarGroups />} />
        <Route path='/uk-groups' element={<UkGroups />} />
        <Route path='/muscat-groups' element={<MuscatGroup />} />
        <Route path='/bahrain-Groups' element={<BahrainGroups />} />

        <Route path='/login' element={<Login />} />
      </Route>
    )
  )
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
