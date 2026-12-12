import { BrowserRouter, Routes, Route, Link, useNavigate, useParams, data } from "react-router-dom";
import './App.css';
import './bootstrap.min.css';
import { useEffect, useReducer, useState } from "react";
import { QueryClient, QueryClientProvider, useQuery } from "react-query";
import Axios from "axios";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { type } from "@testing-library/user-event/dist/type";
import Navbar from "./component/Navbar";
import Home from "./component/Home";
import Store from "./component/Store";
import Cart from "./pages/Cart";
import { ShopContextProvider } from "./context/shopConntext";
import ProductInfo from "./pages/ProductInfo";
import { Welcome } from "./component/Welcome";
import AdminPage from "./component/AdminPage";
import AdminAdd from "./component/AdminAdd";
import AdminProduct from "./component/AdminProduct";
import AdminEdit from "./component/AdminEdit";
import AdminDelete from "./component/AdminDelete";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./component/ProtectedRoute";
import Login from "./component/Login";
import Register from "./component/Register";
import MyOrder from "./component/MyOrder";
import Orders from "./pages/Orders";
import AddAdmin from "./component/AddAdmin";
import RemoveAdmin from "./component/RemoveAdmin";

function App() {

  return (
    <div className='App bg-light'>
      <AuthProvider>
        <ShopContextProvider>
          <BrowserRouter>
            <Navbar />
            <Welcome />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
              <Route path="/admin/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
              <Route path="/admin/add-Admin" element={<ProtectedRoute><AddAdmin /></ProtectedRoute>} />
              <Route path="/admin/remove-Admin" element={<ProtectedRoute><RemoveAdmin /></ProtectedRoute>} />
              <Route path="/admin/add" element={<ProtectedRoute><AdminAdd /></ProtectedRoute>} />
              <Route path="/admin/delete/:id" element={<ProtectedRoute><AdminDelete /></ProtectedRoute>} />
              <Route path="/admin/delete" element={<ProtectedRoute><AdminProduct /></ProtectedRoute>} />
              <Route path="/admin/edit" element={<ProtectedRoute><AdminProduct /></ProtectedRoute>} />
              <Route path="/admin/edit/:id" element={<ProtectedRoute><AdminEdit /></ProtectedRoute>} />
              <Route path="/store" element={<Store />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register/>} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/myorder" element={<MyOrder />} />
              <Route path="/product/:id/:name?" element={<ProductInfo />} />
            </Routes>
          </BrowserRouter>
        </ShopContextProvider>
      </AuthProvider>
    </div>
  );
}

export default App