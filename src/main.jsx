
import "./assets/scss/main.scss"
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from "react-dom/client"
import { store } from "./assets/store/index.js"
import { Provider } from "react-redux"
import { contactSlice } from "./assets/store/contact/ContactSlice.js"


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Provider store={store}>
      <App />
    </Provider>
  </BrowserRouter>
)
