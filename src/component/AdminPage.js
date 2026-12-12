import { Link } from "react-router-dom";

const AdminPage = () => {

    return (
        <div className="bg-danger container my-4 rounded-5 w-75 p-2 py-5">
            <div className="bg-primary w-50 border-dark border shadow-lg mb-4 container rounded p-3 text-light outline-dark ">وارد شدید admin به عنوان</div>
            <Link to="add"><button className="btn btn-card  btn-outline-dark btn-light py-3 fw-semibold px-5 mt-3 mx-1" style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} >اضافه کردن</button></Link>
            <Link to="delete"><button className="btn  btn-card btn-outline-dark btn-light py-3 fw-semibold px-5 mt-3  mx-1" style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} >حذف کردن</button></Link><br />
            <Link to="edit"><button className="btn  btn-card btn-outline-dark btn-light py-3 fw-semibold px-5 mt-3" style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} >ویرایش محصول</button></Link>
            <br/>
            <Link to="orders"><button className="btn  btn-card btn-outline-dark btn-light py-3 fw-semibold px-4 mt-3" style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} >سفارش کاربران</button></Link>
            <br/>
            <Link to="add-admin"><button className="btn  btn-card btn-outline-dark btn-light py-3 fw-semibold px-4 mt-3" style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} >اضافه کردن ادمین</button></Link>
            <Link to="remove-admin"><button className="btn  btn-card btn-outline-dark btn-light py-3 fw-semibold px-4 mt-3" style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} >حذف ادمین</button></Link>
        </div>
    )
}


export default AdminPage; 