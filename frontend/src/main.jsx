import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {createBrowserRouter, RouterProvider, Route, createRoutesFromElements} from 'react-router-dom';
import Layout from './Layout.jsx';
import UploadText from './pages/UploadText.jsx';
import Retrieve from './pages/Retrieve.jsx';
import UploadImage from './pages/UploadImage.jsx';
import Home from './pages/Home.jsx';
import UploadFile from './pages/UploadFile.jsx';
import UploadVideo from './pages/UploadVideo.jsx';
import LiveClipboard from "./pages/LiveClipboard.jsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/text" element={<UploadText />} />
      <Route path="/image" element={<UploadImage />} />
      <Route path="/file" element={<UploadFile />} />
      <Route path="/video" element={<UploadVideo />} />
      <Route path="/text/:code" element={<UploadText />} />
      <Route path="/image/:code" element={<UploadImage />} />
      <Route path="/file/:code" element={<UploadFile />} />
      <Route path="/video/:code" element={<UploadVideo />} />
      <Route path="/retrieve/:code" element={<Retrieve />} />
      <Route path="/retrieve" element={<Retrieve />} />
      <Route path="/live" element={<LiveClipboard />} />
    </Route>
  )
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
