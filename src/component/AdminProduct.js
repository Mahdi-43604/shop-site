import { Link } from "react-router-dom";
import { useContext } from "react";
import { ShopContext } from "../context/shopConntext";


const AdminProduct = () => {

    const { productsData } = useContext(ShopContext)

    return (
        <div>
            <div className="d-flex  flex-wrap justify-content-center">
                {productsData.map(
                    (item) => {
                        return (
                            <Link className="shadow-lg m-3 col-3 col-lg-2 rounded-5 bg-success text-decoration-none " to={`${item.id}`} key={item.id}>
                                <div className="rounded-5 my-3 col-10 container">
                                    <img className="shadow col-12 rounded-4" src={item.productImage} />
                                    <h5 className="my-2 text-light fw-bolder" >{item.productName}</h5>
                                </div>
                            </Link>
                        )
                    })}
            </div>
        </div>
    )
}



export default AdminProduct; 