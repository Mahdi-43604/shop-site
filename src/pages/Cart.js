import React, { useContext } from "react";
import CartItem from "../component/CartItem";
import { ShopContext } from "../context/shopConntext";
import { Link } from "react-router-dom";

const Cart = () => {
    const { cartItems, productsData, clearCart } = useContext(ShopContext)
    const totalCount = cartItems?.reduce((total, item) => { return total + item.count; }, 0);

    const totalPrice = calculateTotal(cartItems, productsData);

    const handleOrder = async () => {
        const token = localStorage.getItem("authToken")
        if (cartItems.length === 0) {
            alert("سبد خرید خالی است")
            return
        }
        if (!window.confirm("سفارش ثبت شود؟")) return;
        try {
            const res = await fetch("http://localhost:5000/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ items: cartItems })
            })
            const data = await res.json()
            if (res.ok) {
                alert("سفارش با موفقیت ثبت شد")
                clearCart()
                        localStorage.setItem("show_app", "true")
            } else { alert(data.message) }
        } catch (error) {
            console.log("Error:", error.message);
        }
    }

    const clearAllCart = () => {
        const result = window.confirm("سبد خرید خالی شود؟")
        if (result) clearCart()
    }
    return (
        <>
            <Link to={"/myorder"} className="btn btn-primary btn-sm m-2 float-end fw-bold text-white px-2"> سفارشات</Link>
            <br/>
            <div className="row mt-2 mb-4 gap-4 mx-auto container">
                <CartItem />
            </div>
            {cartItems.length === 0 ? <Link to={"/store"} className="bg-danger p-4 text-decoration-none text-white rounded-4 fw-bold px-5">سبد خرید خالی است</Link> : <button onClick={clearAllCart} className="btn btn-danger m-3 btn-sm" >خالی کردن سبد خرید</button>}
            <div className="m-5 bg-light rounded border p-2 ">
                <p>{totalCount} : تعداد محصول خریداری شده </p>
                <p>{totalPrice} :  قیمت نهایی</p>
                <button onClick={handleOrder} className="btn btn-success m-2 ">ثبت نهایی</button>
            </div>
        </>
    )

}

export default Cart;

export function calculateTotal(cartItem, productsData) {
    return cartItem?.reduce((totalPrice, cartItem) => {
        // پیدا کردن محصول بر اساس id
        const product = productsData.find(product => product.id === cartItem.id);
        // اگر محصول وجود داشته باشد، قیمت مربوطه را به مجموع اضافه کنید
        if (product) {
            totalPrice += product.price * cartItem.count;
        }
        return totalPrice;
    }, 0);
}