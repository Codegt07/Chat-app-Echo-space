import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import {Provider} from "react-redux"
import { store } from "./redux/store.js";
export const serverUrl="https://chat-app-echo-space.onrender.com"

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <Provider store={store}>
    <App />
  </Provider>

  </BrowserRouter>
);
