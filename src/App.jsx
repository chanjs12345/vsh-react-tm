import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Error } from './layout/404'
import { Default } from './layout/default'
import { Dashboard } from './layout/dashboard'
import { LoginPage } from './layout/loginPage'
import { RequireAuth } from './features/auth/requireAuth'
import { ToastContainer, Slide } from 'react-toastify'
import { Profile } from './features/profile/profile'
import { OneTicket } from './features/ticketDetail/oneTicket'

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace/>} />
      <Route path="/login" element={<LoginPage/>} />

      {/* Add redirect if not login*/}
      <Route element={<RequireAuth/>}>
        <Route path="/dashboard" element={<Dashboard/>} >
        <Route index element={<Navigate to="/dashboard/profile" replace/>} />
        <Route path="profile" element={<Profile/>} />
        <Route path="calendar" element={<Default />} />
        <Route path="product/phone" element={<Default />} />
        <Route path="product/tab" element={<Default />} />
        <Route path="*" element={<Error />} />
        <Route path="ticket/:id" element={<OneTicket/>}/>
      </Route>
      </Route>


      <Route path="*" element={<Error/>} />
    </Routes>
              {/* Global Toast Notification Container */}
          <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable={true}
        pauseOnHover={false}
        theme="dark"
        transition={Slide}
      />
    </>
  )
}

export default App
