import {Outlet} from 'react-router-dom';
import Navigation from './pages/Auth/navigation.jsx';
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import "react-toastify/dist/React"

function App() {

  return (
    <>
    <ToastContainer />
    <Navigation />
    <main className="py-3">
      <Outlet/>
    </main>

    </>
  )
}

export default App
