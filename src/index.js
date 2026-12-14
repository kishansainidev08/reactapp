import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter, HashRouter, Route, Routes } from 'react-router';
import About from './AboutUs/AboutUs';
import Root from './Root/Root';
import App from './App';
import Services from './Services/Services';
import Work from './Work/Work';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter basename='/reactapp'>
  <Routes>
    <Route Component={Root}>
      <Route index Component={App} />
      <Route path='work' Component={Work} />
      <Route path='services' Component={Services} />
      <Route path='about' Component={About} />
  </Route>
  </Routes>
  </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
