import { useContext, useState } from "react";
import { ShopContext } from "../context/shopConntext";

const AdminAdd = () => {
    const { productsData, setProductsData } = useContext(ShopContext)

    const [newName, setNewName] = useState("");
    const [newImg, setNewImg] = useState("");
    const [newPrice, setNewPrice] = useState("");
    const [newDescription, setNewDescription] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [serverError, setServerError] = useState("");
    const [addMessage, setAddMessage] = useState("");

    const updatedProductsHandler_Add = async () => {
        if (!newName || !newImg || !newPrice || !newDescription) {
            setErrorMessage("لطفاً تمام فیلدها را پر کنید ");
            return;
        }

        setErrorMessage("");
        setServerError("");
        setAddMessage("");
        const newProduct = {
            id: productsData.length > 0
                ? Math.max(...productsData.map(item => item.id)) + 1
                : 1,
            productName: newName,
            price: Number(newPrice),
            productImage: newImg,
            description: newDescription
        }
        try {
            const token = localStorage.getItem("authToken")
            const res = await fetch("http://localhost:5000/products", {
                method: "POST",
                headers: { 
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(newProduct)
            })
            if (!res.ok) throw new Error("خطا در افزودن محصول");
            const data = await res.json()
            setProductsData(prevProducts => [...prevProducts, data]);
            setAddMessage("محصول با موفقیت اضافه شد");
        } catch (error) {
            setAddMessage("");
            setServerError(error.message)
        }
    }

    return (
        <div className="w-75 shadow-lg container rounded-5 my-2 p-4 bg-danger">
            <br />
            <div>
                <h2 className="bg-light shadow-lg rounded-5 py-4 mb-4"> اضافه کردن به محصولات</h2>
                {errorMessage && <div className="my-3">{errorMessage}</div>}
                {serverError && <div className="my-3">{serverError}</div>}
                {addMessage && !errorMessage && <div className="my-3">{addMessage}</div>}
            </div>
            <input onChange={(e) => setNewName(e.target.value)} placeholder="نام محصول را وارد کنید" style={{ textAlign: 'right', direction: 'rtl' }} /><br />
            <input onChange={(e) => setNewImg(e.target.value)} placeholder="لینک عکس را وارد کنید " style={{ textAlign: 'right', direction: 'rtl' }} /><br />
            <input onChange={(e) => setNewPrice(e.target.value)} placeholder="قیمت را وارد کنید" style={{ textAlign: 'right', direction: 'rtl' }} /><br />
            <input onChange={(e) => setNewDescription(e.target.value)} placeholder="توضیحات را وارد کنید" style={{ textAlign: 'right', direction: 'rtl' }} />
            <br />
            <button className="btn btn-card btn-outline-dark btn-light py-3 fw-semibold px-5 mt-3" style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} onClick={updatedProductsHandler_Add} >اضافه کردن</button>
        </div>
    )
};

export default AdminAdd;