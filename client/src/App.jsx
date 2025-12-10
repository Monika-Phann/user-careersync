// import { BrowserRouter as Router } from 'react-router-dom'
// import { Box } from '@mui/material'
// import Navbar from './components/Navbar/Navbar'
// import Footer from './components/Footer/Footer'
// import AppRoutes from './routes/AppRoutes'

// function App() {
//   return (
//     <Router>
//       <Box
//         sx={{
//           minHeight: '100vh',
//           display: 'flex',
//           flexDirection: 'column',
//           background: '#f5f7fb',
//         }}
//       >
//         <Navbar />
//         <Box
//           component="main"
//           sx={{
//             flex: 1,
//             paddingBottom: '56px',
//           }}
//         >
//           <AppRoutes />
//         </Box>
//         <Footer />
//       </Box>
//     </Router>
//   )
// }

// export default App


import { BrowserRouter as Router } from 'react-router-dom'
import { Box } from '@mui/material'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <Router>
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          background: '#f5f7fb',
        }}
      >
        <Navbar />
        <Box
          component="main"
          sx={{
            flex: 1,
            paddingBottom: '56px',
          }}
        >
        </Box>
        <Footer />
      </Box>
    </Router>
  )
}

export default App
