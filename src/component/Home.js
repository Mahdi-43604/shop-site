import { Link } from "react-router-dom";

const Home = () => {

    return (
        <div className="">
            <div className="bg-black text-white">home</div>
            <div className="row gap-4 m-2 p-4">
                <Link to="/store" className="col col-12 col-lg-11 card m-lg-4 py-4 bg-danger text-white  text-decoration-none">
                    <div>محصولات</div>
                </Link>
                <Link to="/cart" className="col col-5 col-lg-3 card m-lg-4 py-4 bg-danger text-white   text-decoration-none">
                    <div>Cart</div>
                </Link>
                <Link to="/store" className="col col-5 col-lg-3 card m-lg-4 py-4 bg-danger text-white  text-decoration-none">
                    <div>Shop</div>
                </Link>
                <Link to="/cart" className="col col-5 col-lg-3 card m-lg-4 py-4 bg-danger text-white  text-decoration-none">
                    <div>Cart</div>
                </Link>
            </div>
        </div >
    )

}

export default Home;