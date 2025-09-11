import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import "./index.css"
import { Route, RouterProvider, createRoutesFromElements } from 'react-router'
import { createBrowserRouter } from 'react-router'
import { Provider } from 'react-redux'
import store from './redux/store.js'

// private route
import PrivateRoyte from './components/PrivateRoyte.jsx'


// auth
import Login from './pages/Auth/Login.jsx'
import Register from './pages/Auth/Register.jsx'
import Profile from './pages/User/Profile.jsx'

import AdminRouts from './pages/Admin/AdminRouts.jsx'
import UserList from './pages/Admin/UserList.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>

      <Route path='/login' element={<Login />}></Route>
      <Route path='/register' element={<Register />}></Route>

      <Route path="" element={<PrivateRoyte />}>
        <Route path='/profile' element={<Profile />} />
      </Route>
      {/* Admin Routes */}
      <Route path='/admin' element={<AdminRouts />}>
      <Route path='userlist' element={<UserList />}/>
      </Route>

    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
)
