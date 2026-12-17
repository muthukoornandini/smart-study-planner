
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddSession from "./pages/AddSession";
import EditSession from "./pages/EditSession";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {
    return (
        <BrowserRouter>
            

            <Routes>
                <Route path="/" element={<Register />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />

                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/add-session" element={<AddSession />} />
                    <Route path="/edit-session/:id" element={<EditSession />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
