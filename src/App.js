import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import Navbar from './Components/NavigationBar/Navbar';
import Footer from './Components/Footer/Footer';
import Login from './Components/Login/Login';
import Register from './Components/Registeration/Register';
import FarmerDashboard from './Components/User/FarmerDashboard';
import CropDetails from './Components/Crop/CropDetails';
import DeleteCrops from './Components/Crop/DeleteCrop';
import UpdateCrops from './Components/Crop/UpdateCrops';
import Order from './Components/Order/Order';
import Cart from './Components/Cart';

const App = () => {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <BrowserRouter>
            <div>
                <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
                <Routes>
                    <Route exact path='/' element={<Home searchQuery={searchQuery} />} />
                    <Route path='/about' element={<About />} />
                    <Route path='/contact' element={<Contact />} />
                    <Route path='/navbar' element={<Navbar />} />
                    <Route path='/login' element={<Login />} />
                    <Route path="/Cart" element={<Cart />} />
                    <Route path='/register' element={<Register />} />
                    <Route path="/crop/:cropId" element={<CropDetails />} />
                    <Route path='/deleteCrops' element={<DeleteCrops />} />
                    <Route path="/crop/:cropId" element={<CropDetails />} />
                    <Route path='/UpdateCrops' element={<UpdateCrops />} />
                    <Route path='/order' element={<Order />} />
                    <Route path='/FarmerDashboard' element={<FarmerDashboard />} />
                    <Route path='/footer' element={<Footer />} />
                </Routes>
                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
