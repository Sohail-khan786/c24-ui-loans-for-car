import { BrowserRouter as Router } from "react-router-dom";
import LoansForCarApp from "./LoansForCarApp";

import "antd/dist/reset.css";
import "./index.css";

function App() {
  return (
    <Router>
      <LoansForCarApp />
    </Router>
  );
}

export default App;
