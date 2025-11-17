import React from 'react';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import MenuBar from '../Components/Menu/MenuBar';
import Footer from '../Components/Footer';
import LoginModal from '../Components/Modals/LoginModal';
import RegistreModal from '../Components/Modals/RegistreModal';
import SignUpEmailVerify from "../Components/Modals/SignUpEmailVerify";
import ResetEmailVerify from '../Components/Modals/VerifyCodeModal';
import ResetPwd from '../Components/Modals/ResetPwdModal';
import UpdateEmail from '../Components/Modals/UpdateEmail';
import EditPostModal from '../Components/Modals/Post/EditREModal';

const Layout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Fixed navbar */}
      <div className="fixed w-full top-0 z-50">
        <MenuBar />
      </div>
      
      {/* Main content with padding for navbar */}
      <main className="flex-grow pt-20"> {/* pt-20 matches navbar height */}
        <Outlet />
      </main>
      
     
      
      {/* Modals and Toasts */}
      <ToastContainer 
        position="top-center"
        autoClose={5000}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        className="mt-16" 
      />
      
      <LoginModal />
      <RegistreModal />
      <SignUpEmailVerify />
      <ResetPwd />
      <ResetEmailVerify />
      <UpdateEmail />
       {/* Footer */}
       <Footer />
    </div>
  );
};

export default Layout;