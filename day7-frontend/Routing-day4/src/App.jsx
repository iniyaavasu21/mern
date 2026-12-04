/* import { BrowserRouter,Routes,Route } from "react-router-dom"
import Navbar from'./Components/Navbar'
import Page1 from "./pages/Page1"
import Page2 from "./pages/Page2"
import Page3 from "./pages/Page3"

function App() {
  
  return (
    <div>
      <BrowserRouter>
      <Navbar/> 
        <Routes>

         <Route path="/" element={<Page1 />}/>
         <Route path="/plans" element={<Page2 />}/>
         <Route path="/Price" element={<Page3 />}/>

        </Routes>
      </BrowserRouter>
    </div>
      
  )
}
export default App
 */

/* import Todos from "./Components/Todos";

function App() {
    return (
        <div>
            <Todos />
        </div>
    );
}

export default App; */

/* import Users from "./Components/Users";

function App() {
    return (
        <div>
            <Users />
        </div>
    );
}

export default App;
 */
/* 
import StudentCRUD from "./Components/StudentCRUD";

function App() {
    return (
        <div>
            <StudentCRUD />
        </div>
    );
}

export default App; */


import ErrorBoundary from "./Components/ErrorBoundary";
import StudentCRUD from "./Components/StudentCRUD";

function App() {
    return (
        <ErrorBoundary>
            <StudentCRUD />
        </ErrorBoundary>
    );
}

export default App;
