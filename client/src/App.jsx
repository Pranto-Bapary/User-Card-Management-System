import Navbar from "./components/Navbar";

import UserCard from "./components/UserCard";
import { Home } from "./pages/Home";

import "react-toastify/dist/ReactToastify.css";


function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
      <div className="space-y-4">
        <Navbar />
        <Home />
      </div>
    </>
  );
}

export default App;
