import { useContext } from "react";
import { ShopContext } from "../context/shopConntext";
const CartItem = () => {
    const { cartItems, addToCart, removeFromCart, deleteFromCart, productsData } = useContext(ShopContext)

    return (
        <div>
            <div>{productsData.map((p) => {
                if (cartItems?.some((i) => i.id === p.id && i.count > 0)) {
                    return (
                        <div className="row p-2 flex-row-reverse container text-end shadow border bg-secondary rounded">
                            <img className="col-4 col-md-3 col-lg-2 p-1 rounded-5" src={p.productImage} />
                            <div className="col pt-4 px-4">
                                <h3 className="text-light">{p.productName}</h3>
                                <str className="text-white"><strong>{p.price}$</strong> : قیمت </str>
                                <div>
                                    <button onClick={() => addToCart(p.id)} className="btn-primary btn btn-sm px-2">+</button>
                                    <strong className="text-light m-1">{cartItems?.filter((row) => row.id === p.id)[0]?.count}</strong>
                                    <button onClick={() => removeFromCart(p.id)} className="btn-primary btn btn-sm px-2 m-1">-</button>
                                    <button onClick={() => deleteFromCart(p.id)} className="btn-danger btn btn-sm px-3 "><strong>حذف از سبد خرید</strong></button>
                                </div>
                            </div>
                        </div>
                    )
                }
            })}</div>
        </div>
    )
}

export default CartItem; 