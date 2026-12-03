import React, { useEffect } from 'react'
import Home from './Website/Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import About from './Website/Pages/About';
import Department from './Website/Pages/Department';
import Services from './Website/Pages/Services';
import ServiceDetails from './Website/Pages/ServiceDetails';
import Doctors from './Website/Pages/Doctors';
import DepartmentDetails from './Website/Pages/DepartmentDetails';
import Contact from './Website/Pages/Contact';
import Appointment from './Website/Pages/Appointment';
import NotFound from './Website/Pages/NotFound';
import Dashbaord from './Admin/Apages/Dashbaord';
import ServiceManage from './Admin/Apages/ServiceManage';
import ServiceAdd from './Admin/Apages/ServiceAdd';
import DocotorsManage from './Admin/Apages/DocotorsManage';
import Alogin from './Admin/Apages/Alogin';
import { Slide, ToastContainer } from 'react-toastify';
import Login from './Website/Pages/Login';
import Register from './Website/Pages/Register';
import Editrofile from './Website/Pages/Editrofile';
import UserManage from './Admin/Apages/UserManage';

function App() {

  useEffect(() => {
    if (window.AOS) {
      window.AOS.init();
    }
  }, []);

  return (
    <BrowserRouter>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Slide}
      />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/department' element={<Department />} />
        <Route path='/service' element={<Services />} />
        <Route path='/servicedetails' element={<ServiceDetails />} />
        <Route path='/doctors' element={<Doctors />} />
        <Route path='/departmentdetails' element={<DepartmentDetails />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/appointment' element={<Appointment />} />
        <Route path='/login' element={<Login />} />
        <Route path='/newuser' element={<Register />} />
         <Route path='/edituser' element={<Editrofile />} />

        <Route path='*' element={<NotFound />} />


        {/* /adminrouter */}

        <Route path='/dash' element={<Dashbaord />} />
        <Route path='/servicemange' element={<ServiceManage />} />
        <Route path='/serviceadd' element={<ServiceAdd />} />
        <Route path='/doctorsmanage' element={<DocotorsManage />} />
        <Route path='/alogin' element={<Alogin />} />
        <Route path='/usermanage' element={<UserManage />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App