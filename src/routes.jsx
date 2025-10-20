

import { BrowserRouter as Router, Route, Routes, } from 'react-router-dom'
import JobLists from './components/JobLists'
import Home from './components/Home'
import Navbar from './components/Navbar'


const AppRouter= () => {
   
    return (
        <div>

            <Router>
                <Navbar />
                <Routes >
                    <Route path="/" element={<Home/>} />
                    <Route path="/job_listing" element={<JobLists />} />

                </Routes>
            </Router>

        </div>
    )
}

export default AppRouter