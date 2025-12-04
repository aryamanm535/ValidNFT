import logo from './logo.svg';
import './App.css';
import './App.scss';
import { Route,Routes ,BrowserRouter} from 'react-router-dom';

import Dash from './components/dash';
import Farms from './components/farms';
import Pools from './components/pools';
import toast, { Toaster } from 'react-hot-toast';


function App() {
  return (
    <>
    <Toaster/>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dash/>}></Route>
        <Route path="/farm" element={<Farms/>}></Route>
        <Route path="/pools" element={<Pools/>}></Route>
      </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
