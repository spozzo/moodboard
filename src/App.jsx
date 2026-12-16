import { useEffect, useState } from 'react'

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Moodboards from "./pages/Moodboards";
import NotFound from "./pages/NotFound";
import './App.css'


function App() {
    
    function PreviewComponent(){
        return (
            <Router>
                <NavBar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/moodboards" element={<Moodboards />} />
                    <Route path="/signup" element={<Signup />} />
                    {/* Catch-all 404 route: matches any URL the routes above don't */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Router>


        )
    }

    return (
    <PreviewComponent />

)}

export default App;

