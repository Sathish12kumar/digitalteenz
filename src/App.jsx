import "./App.css";
import Alert from "./components/Alert";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <div className="home">
        <Alert />
      </div>
    </>
  );
}

export default App;
