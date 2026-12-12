import { useEffect, useState } from "react";

const Orders = () => {
    const [orders, setOrders] = useState([])
    const token = localStorage.getItem("authToken")

    const changeStatus = async (id, status) => {
        try {
            const res = await fetch(`http://localhost:5000/orders/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify({ status: status })
            })
            const data = await res.json()
            if (!res.ok) throw new Error("خطای سرور");
            setOrders(data)
        } catch (error) {
            console.log(error.message);
        }
    }

    const getAllOrders = async () => {
        try {
            const res = await fetch("http://localhost:5000/orders", {
                method: "GET",
                headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` }
            })
            if (!res.ok) throw new Error("خطای سرور")
            const data = await res.json()
            setOrders(data)
        } catch (error) {
            console.log(error.message);
        }
    }
    useEffect(() => {
        getAllOrders()
    }, [])
    const order = orders.map((p) => p.items)
    useEffect(() => {
        console.log(order)
    }, [orders])

    return (
        <div className="bg-dark">
            {orders.map((user) => {
                return <div style={{ width: "350px" }} className="container shadow border rounded-4 bg-success text-white mb-3 p-4">
                    <p className="fw-bold">:شناسه کاربر <p>{user.user}</p></p>
                    {user.items.map((product) => {
                        return (
                            <ul className=" card py-3 shadow list-unstyled" >
                                <li> نام محصول: {product.productName}</li>
                                <li>$قیمت واحد: {product.price}</li>
                                <li> تعداد: {product.count}</li>
                            </ul>
                        )
                    })}
                    <p className="fw-bold">:تلفن کاربر <p>{user.phone}</p></p>
                    <p className="fw-bold">:آدرس کاربر <p>{user.address}</p></p>
                    <select className={`p-2 fw-bold ${user.status === "در انتظار بررسی"
                        ? " bg-primary text-white"
                        : user.status === "تحویل داده شده"
                            ? "bg-success" : "bg-warning"}`}
                        value={user.status} onChange={(e) => changeStatus(user._id, e.target.value)}>
                        <option value={"در انتظار بررسی"} className="bg-primary rounded">در انتظار بررسی</option>
                        <option value={"تحویل داده شده"} className="bg-success">تحویل داده شده</option>
                        <option value={"ارسال به پست"} className="bg-warning">ارسال به پست</option>
                    </select>
                </div>
            })}
        </div >
    )
}

export default Orders