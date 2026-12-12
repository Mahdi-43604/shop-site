import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/shopConntext";

const AdminEdit = () => {
    const { productsData, setProductsData } = useContext(ShopContext)

    const { id } = useParams();
    const item = productsData.find(p => String(p.id) === String(id));

    const [newName, setNewName] = useState("");
    const [newImg, setNewImg] = useState("");
    const [newPrice, setNewPrice] = useState("");
    const [newDescription, setNewDescription] = useState("");
    const [message, setMessage] = useState(false)

    useEffect(() => {
        if (item) {
            setNewName(item.productName || "");
            setNewImg(item.productImage || "");
            setNewPrice(item.price ?? "");
            setNewDescription(item.description || "");
        }
    }, [item]);

    const updatedProductsHandler = async () => {
        try {
            const token = localStorage.getItem("authToken")
            const res = await fetch(`http://localhost:5000/products/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
                body: JSON.stringify({
                    productName: newName,
                    price: Number(newPrice),
                    productImage: newImg,
                    description: newDescription
                })
            })
            if (!res.ok) throw new Error("خطا در ویرایش محصول")
            const data = await res.json()
            setProductsData(prevProduct =>
                prevProduct.map(item =>
                    item.id === data.id ? data : item
                )
            )
            setMessage(true);
        } catch (error) {
            console.log("Error:", error.message);
        }
    }

    if (!item) return <p>چنین محصولی پیدا نشد</p>;

    return (
        <div className="w-75 container rounded-5 my-2 p-4 bg-danger">
            <br />
            <h2 className="bg-light shadow-lg mb-4 rounded-5 py-4"> "( ویرایش محصول "( {item.productName} </h2>
            <div className="my-3">فقط قسمتی که نیاز به تغییر دارد را پر کنید *</div>
            {message && <h5>محصول بروزرسانی شد</h5>}
            <input onChange={(e) => setNewName(e.target.value)} placeholder="نام جدید محصول را وارد کنید" style={{ textAlign: 'right', direction: 'rtl' }} /><br />
            <input onChange={(e) => setNewImg(e.target.value)} placeholder="لینک جدید عکس را وارد کنید ..." style={{ textAlign: 'right', direction: 'rtl' }} /><br />
            <input onChange={(e) => setNewPrice(e.target.value)} placeholder="قیمت جدید را وارد کنید" style={{ textAlign: 'right', direction: 'rtl' }} /><br />
            <input onChange={(e) => setNewDescription(e.target.value)} placeholder="توضیحات جدید را وارد کنید" style={{ textAlign: 'right', direction: 'rtl' }} />
            <br />
            <button className="btn btn-card btn-outline-dark btn-light py-3 fw-semibold px-5 mt-3" style={{ boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)", transform: "translateY(-2px)", transition: "all 0.3s ease-in-out" }} onClick={updatedProductsHandler} >ویرایش کردن</button>
            <br />
            <br />
        </div>
    )

};
export default AdminEdit;
