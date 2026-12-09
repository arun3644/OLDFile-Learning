import AppRoutes  from "./routes/index"
import { BrowserRouter as Router } from "react-router-dom"
import "../src/styles/globals.css";
import {FormContext} from "./context/FormContext";

export default function App() {
  return (
    <FormContext>
      <AppRoutes />
    </FormContext>
  )
}
