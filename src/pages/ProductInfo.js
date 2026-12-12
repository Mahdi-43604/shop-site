import { Link, useParams } from "react-router-dom";
import { ShopContext } from "../context/shopConntext";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const ProductInfo = (props) => {
    const { cartItems, addToCart, removeFromCart, productsData} = useContext(ShopContext)
    const {user} = useContext(AuthContext)    

    const params = useParams()
    const kala = productsData?.filter((row) => row.id == params.id)[0]

    return (
        <div>
            <div className="row bg-danger gap-3 container rounded shadow m-3 mx-auto p-2 px-lg-5">
                <div className="col my-3 ">
                    <h3 className="card card-title ">{kala.productName}</h3>
                    <span className="card-body text-end text-light textAaa p-2">{kala.description} </span>
                </div>
                <img className="col col-5 col-lg-3 float-end bg-white m-3 p-3 mx-lg-5 p-lg-5 rounded-5 shadow h-50" src={kala.productImage} />
            </div>
            {user?.role === "user" &&
                <div className="border shadow rounded-5">
                    <strong className=" py-2">
                        <div className="m-3">تعداد در سبد خرید</div>
                        <button onClick={() => addToCart(Number(params.id))} className="btn-primary btn btn-sm px-2">+</button>
                        <span className="text-dark p-2 ">{cartItems?.filter((row) => row.id === Number(params.id))[0]?.count || 0}</span>
                        <button onClick={() => removeFromCart(Number(params.id))} className="btn-primary btn btn-sm px-2 m-1">-</button><br />
                        <Link to={`/cart`}>
                            <button className="btn btn-success my-4 p-2 col-6 " >رفتن به سبد خرید</button>
                        </Link>
                    </strong>
                </div>}
        </div>
    )
}

export default ProductInfo;