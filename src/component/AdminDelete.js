import { Link, useNavigate, useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { ShopContext } from "../context/shopConntext";

const AdminDelete = () => {
    const { productsData, setProductsData,deleteFromCart } = useContext(ShopContext)
    const [isHovered, setIsHovered] = useState(false)

    const { id } = useParams();
    const navigate = useNavigate()
    const item = productsData.find(p => String(p.id) === String(id));

    const deleteHandler =async () => {
        try {
            const token = localStorage.getItem("authToken")
            const res =await fetch(`http://localhost:5000/products/${id}`,{
                method:"DELETE",
                headers: {"Authorization": `Bearer ${token}`}
            })
            if(!res.ok)  throw new Error("خطا در حذف محصول")
            const updatedProducts = productsData.filter(item => String(item.id) !== String(id));
            setProductsData(updatedProducts);
            deleteFromCart(Number(id))
            navigate("/admin/delete")
        } catch (error) {
            console.log("Error:", error.message);
        }
    }

    if (!item) return (
        <Link to="/admin/delete">
            <br />
            <button onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} className="w-50 btn container text-light btn-outline-dark rounded-5 m-6 p-5 " style={{ transition: "all 0.3s ease-in-out", transform: " 0.3s ease-in-out, box-shadow 0.3s ease-in-out", backgroundColor: isHovered ? "#212529" : "#dc3545" }} ><h4> برگشت  به عقب</h4></button>
        </Link>)
    return (
        <div className="w-75 shadow-lg container rounded-5 my-2 p-4 bg-danger">
            <br />
            <h2 className="bg-light shadow-lg rounded-5 py-4"> "( حذف محصول "( {item.productName} </h2>
            <br />
                <button className="btn btn-card btn-outline-dark btn-light py-3 fw-semibold px-5 " style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} onClick={deleteHandler} >
                    حذف کردن
                </button><br/>
            <Link to="/admin/delete">
                <button className="  btn btn-card btn-outline-dark btn-light py-3 fw-semibold px-4 mt-4" style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} >
                    برگشت بدون حذف محصول
                </button>
            </Link>
        </div>
    )

};
export default AdminDelete;
