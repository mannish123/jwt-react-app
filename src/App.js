import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Login from './Login';
import Home from './Home';
import About from './About';
import ProductList from './Product/ProductList';
import { Provider } from 'react-redux';
import store from './store';
function App() {
  return (
     <Provider store={store}> 
       <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<ProductList />} />
        </Routes>
      </Router>
      </Provider>
  );
}

export default App;
