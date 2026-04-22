import React from "react";
import {Browser, Routes} from 'react router-dom'
import Home from '.components/Home'
import Bollywood from './component/Bollywood'
import Hollywood from '/component/Hollywood'


const App =() => {
    return
    <div>
        <BrowserRouter>
        <Routes>
            <Route path="/" element=<Home/>/>
            <Route path="/bollywood" element={<Bollywood/>}/>
            <Route path="hollywood" element={<Hollywood/>}/>       
            </Routes>
        </BrowserRouter>
    </div>
}
export default App