import { useContext } from "react";
import { ShopContext } from "../context/shopConntext";
import StoreItem from "./StoreItem";

const Store = () => {

    const { productsData } = useContext(ShopContext)

    return (
        <div className="row mt-2 gap-4 mx-auto container">
            <div className="row mt-2 gap-4 mx-auto container">
                {productsData.map((kala) => {
                    return (<StoreItem key={kala.id} data={kala} />)
                })}
            </div>
        </div>
    )
}

export default Store;