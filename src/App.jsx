import Dashboard from './components/Dashboard'
import Login from './components/Login'
import {Route,Routes} from "react-router-dom"
import './App.css'



function App() {
  
  
    return (
    
      <Routes>
         <Route path = "/" element ={<Login></Login>}/>
       <Route path = "/dashboard" element ={<Dashboard></Dashboard>}/>
      </Routes>
      
    
  );
    
     
  
}

export default App
