import { Link } from "react-router-dom";
import { ShopContext } from "../context/shopConntext";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const StoreItem = (props) => {

    const { cartItems, addToCart, removeFromCart } = useContext(ShopContext)
    const {user} = useContext(AuthContext)

    const [showBtn, setShowBtn] = useState()
    useEffect(() => {
        setShowBtn(JSON.parse(localStorage.getItem("show_app")) ?? true)
    },[] )

    const onHideBtn = () => {
        setShowBtn()
        localStorage.setItem("show_app", "false")
        addToCart(props.data?.id)
    }

    return (
        <><div className="card bg-danger p-2 col-5 col-md-4 col-lg-3 col-xxl-2 shadow rounded "  >
            <div>
                <Link className=" text-reset text-decoration-none" to={`/Product/${props.data?.id}/${props.data?.productName}`}>
                    <img className="card-img rounded-4 " src={props.data?.productImage} />
                </Link>
                <div>
                    <Link className=" text-reset text-decoration-none" to={`/Product/${props.data?.id}/${props.data?.productName}`}>
                        <h3 className="card-header text-light">{props.data?.productName}</h3>
                        <h3 className="card-header ">{props.data?.price}$</h3>
                        <span className="card-body textTruncate text-light">{props.data?.description} </span>
                    </Link>
                    {user?.role === "user"  &&
                    (showBtn && <button onClick={() => onHideBtn()} className=" btn btn-light my-4 px-3 py-2" >افزودن به سبد خرید</button>
                    || (!showBtn &&
                        <div className="card-footer shadow my-2">
                            <strong className="rounded-3 py-2 ">
                                <div >تعداد در سبد خرید</div>
                                <button onClick={() => addToCart(props.data?.id)} className="btn-primary btn btn-sm px-2">+</button>
                                <span className="text-white p-2">{cartItems?.filter((row) => row.id === props.data?.id)[0]?.count}</span>
                                <button onClick={() => removeFromCart(props.data?.id)} className="btn-primary btn btn-sm px-2 m-1">-</button>
                            </strong>
                        </div>
                    ))}
                </div>
            </div>
        </div></>
    )
}

export default StoreItem;