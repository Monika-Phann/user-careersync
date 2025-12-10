import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home/Home'
// import Programs from '../pages/Programs/Programs'
// import About from '../pages/About/About'
// import Contact from '../pages/Contact/Contact'
// import AuthSignIn from '../pages/Auth/AuthSignIn/AuthSignIn'
// import ForgotPassword from '../pages/Auth/ForgotPassword/ForgotPassword'
// import ResetPassword from '../pages/Auth/ResetPassword/ResetPassword'
// import ResetSuccess from '../pages/Auth/ResetSuccess/ResetSuccess'
// import Register from '../pages/Auth/Register/Register'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {/* <Route path="/programs" element={<Programs defaultCategory="Information Technology" />} />
      <Route path="/programs/banking" element={<Programs defaultCategory="Banking & Finance" />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/signin" element={<AuthSignIn />} />
      <Route path="/forgot" element={<ForgotPassword />} />
      <Route path="/reset" element={<ResetPassword />} />
      <Route path="/reset-success" element={<ResetSuccess />} />
      <Route path="/register" element={<Register />} /> */}
    </Routes>
  )
}

export default AppRoutes

