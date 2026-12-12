import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
    const navigate = useNavigate()
    const { login } = useContext(AuthContext)
    const [name, setName] = useState("")
    const [pass, setPass] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    const CheckHandler = async () => {

        if (!name || !pass) {
            alert("نام کاربری و رمز عبور را وارد کنید");
            return (<div>نام کاربری و رمز عبور را وارد کنید</div>)
        }

        try {
            const res = await fetch("http://localhost:5000/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username: name,
                    password: pass
                })
            })
            const data = await res.json()
            if (!res.ok) {
                alert(data.message || "اطلاعات ورود اشتباه است")
                return
            }
            login(data.user, data.token)
            if (data.user.role === "admin") {
                navigate("/admin")
            } else
                navigate("/")
        } catch (error) {
            alert("ارتباط با سرور برقرار نشد");
        }
    };


    return (
        <div className="w-75 container rounded-5 my-2 p-4 bg-danger">

            <h2 className="my-3 shadow-lg fw-bold bg-light rounded-4 p-3 col-12 col-lg-8 mx-auto">
                ورود به صفحه کاربری
            </h2>

            <div className="col-12 col-lg-8 mx-auto mt-3">
                <input
                    onChange={(e) => setName(e.target.value)}
                    className="form-control p-3 mt-4"
                    placeholder="نام کاربری خود را وارد کنید"
                    style={{ textAlign: "right", direction: "rtl", backgroundColor: "#fadcdcff", fontSize: "16px" }}
                />
            </div>

            <div className="col-12 col-lg-8 mx-auto mt-3">
                <div className="input-group">
                    <button
                        className="btn"
                        style={{
                            backgroundColor: "#0d1c83",
                            fontSize: "24px",
                            padding: "4px"
                        }}
                        onClick={() => setShowPassword((prev) => !prev)}>
                        {showPassword ? "👁️" : "🙈"}
                    </button>
                    <input
                        type={showPassword ? "text" : "password"}
                        onChange={(e) => setPass(e.target.value)}
                        className="form-control p-3 text-end "
                        placeholder="رمز عبور را وارد کنید"
                        style={{ direction: "rtl", backgroundColor: "#fadcdcff", fontSize: "16px" }}
                    />
                </div>
            </div>

            <div className="col-12 col-lg-8 mx-auto mt-4">
                <button
                    onClick={CheckHandler}
                    className="btn btn-card btn-outline-dark btn-light py-3 fw-semibold w-50"
                    style={{
                        boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)",
                        transition: "all 0.3s ease-in-out",
                    }}
                >
                    ورود
                </button>

                <h6 className="mt-4 text-center">
                    <Link to={"/register"}>ثبت نام</Link>
                </h6>
            </div>

        </div>
    );

}

export default Login;