import './App.css'
import {Routes,Route, Navigate} from "react-router-dom";
//impoting pages and components
import Homepage from './pages/Homepage';
import Signuppage from './pages/Signuppage';
import Loginpage from './pages/Loginpage';
import Settingspage from './pages/Settingspage';
import Navbar from './components/Navbar';
//importing stores made of zustnd
import { useAuthStore } from '../store/authStore';
import ProfilePage from './pages/ProfilePage';
import { useEffect } from 'react';
import {Loader} from 'lucide-react';
import {Toaster} from "react-hot-toast";


function App() {
const{authUser,checkAuth, isCheckingAuth}=useAuthStore();
//this automatically calls check auth on reload
useEffect(() => {
checkAuth()
}, [checkAuth]);

if( isCheckingAuth && !authUser){
  return(
    <div className='flex items-center justify-center h-screen'>
      <Loader className='size-10 animate-spin'></Loader>
    </div>
  )
}


  return (
    <>
    <Navbar/>
     <Routes>
      
      <Route path='/' element={authUser ? <Homepage/>:<Navigate to='/login'/>}></Route>
      <Route path='/signup' element={!authUser ?<Signuppage/>:<Navigate to='/'/>}></Route>
      <Route path='/login' element={!authUser ?<Loginpage/>:<Navigate to='/'/>}></Route>
      <Route path='/setting' element={<Settingspage/>}></Route>
      <Route path='/profile' element={authUser ? <ProfilePage/> :<Navigate to='/login'/>}></Route>
     </Routes>
     <Toaster/>
    </>
  )
}

export default App
