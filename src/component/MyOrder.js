import { useEffect, useState } from "react"

const MyOrder = () => {
    const [order, setOrder] = useState([])
    const token = localStorage.getItem("authToken")

    useEffect(() => {
        const getOrder = async () => {
            try {
                const res = await fetch("http://localhost:5000/orders/my-orders", {
                    method: "GET",
                    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` }
                })
                if (!res.ok) throw new Error("خطای سرور");
                const data = await res.json()
                setOrder(data)
                console.log(data);

            } catch (error) {
                console.log(error.message);
            }
        }
        getOrder()
    }, [])



    return (
        <div className="row bg-success justify-content-center">
            {order.map((orderItem) => orderItem.items.map((product =>
                <div className="col-5 col-md-5 col-lg-3 card m-2 p-2" key={product._id}>
                    <div className={`card-header mb-1 col-12 col-md-6 col-lg-7 rounded-3 py-1
                    ${orderItem.status === "در انتظار بررسی"
                            ? " bg-primary text-white"
                            : orderItem.status === "تحویل داده شده"
                                ? "bg-success text-white" : "bg-warning"}`}> {orderItem.status}
                    </div>
                    <span className="col-4 bg-danger rounded text-white bold">تعداد : {product.count}</span>
                    <div>
                        <img style={{ height: "150px" }} src={product.productImg} />
                    </div>
                    <h5 className=" card-title" >{product.productName}</h5>
                    <span className="my-4">$قیمت هر محصول : {product.price}</span>
                </div>)))}
        </div>
    )
}

export default MyOrder