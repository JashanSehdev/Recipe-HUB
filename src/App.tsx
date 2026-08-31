import './App.css';
import Navbar from './components/Navbar'
import Catalog from './pages/Catalog';
import Saved from './pages/Saved'
import RecipePage from './pages/RecipePage';
import { BrowserRouter, Routes, Route} from 'react-router-dom';


function App() {
  return (
    <BrowserRouter>

      <Navbar/>
      <Routes>
        <Route path={"/"} element={<Catalog/>}/>
        <Route path={"/saved"} element={<Saved/>}/>
        <Route path={"/Recipe"} element={<RecipePage/>}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
