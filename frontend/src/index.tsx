import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AuthProvider from './Hooks/AuthProvider';
import { ModalProvider } from './Context/ModalContext';
import { FormProvider } from './Context/FormDataContext';
import { UserProvider } from './Context/UserContext';
import { BreadcrumbProvider } from './Context/BreadCrumbsContext';
import { NotificationProvider } from './Context/chat/NotificationContext';




const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <ModalProvider>
      <Router>
          <AuthProvider>
            <FormProvider>
              <BreadcrumbProvider>
                <UserProvider>
                  <NotificationProvider>
                    <Routes>
                      <Route path="/*" element={<App />} />
                    </Routes>
                  </NotificationProvider>
                </UserProvider>
              </BreadcrumbProvider>
            </FormProvider>
          </AuthProvider>
      </Router>
    </ModalProvider>
  </React.StrictMode>
);

reportWebVitals();
