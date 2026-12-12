import { useState } from "react"
import { useNavigate } from "react-router-dom"


const Register = () => {
    const navigate = useNavigate()
    const [name, setName] = useState("")
    const [pass, setPass] = useState("")
    const [phone, setPhone] = useState("")
    const [address, setAddress] = useState("")
    const [confirmPass, setConfirmPass] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    const CheckHandler = async () => {
        if (!name || !pass || !confirmPass || !phone || !address) {
            alert("تمام فیلدها را پر کنید")
            return
        }
        if (name.length < 4 || pass.length < 4) {
            alert("نام کاربری و رمز عبور باید حداقل ۴ کاراکتر باشند")
            return
        }
        if (pass !== confirmPass) {
            alert("رمزهای عبور یکسان نیستند")
            return
        }
        try {
            const res = await fetch("http://localhost:5000/auth/register", {
                method: "POST",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({ username: name, password: pass, phone: phone, address: address })
            })
            const data = await res.json()
            if (!res.ok) {
                alert(data.message || "اطلاعات ورود اشتباه است")
                return
            }
            alert("ثبت‌ نام با موفقیت انجام شد");
            navigate("/login")

        } catch (error) {
            alert("ارتباط با سرور برقرار نشد");
        }

    }

    return (
        <div className="w-75 container rounded-5 my-2 p-4 bg-danger">

            <h2 className="my-3 shadow-lg fw-bold bg-light rounded-4 p-3 col-12 col-lg-8 mx-auto">
                ایجاد حساب کاربری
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
                <div>
                    <div className="input-group mb-2">
                        <button
                            type="button"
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
                    <div>
                        <input
                            type={showPassword ? "text" : "password"}
                            onChange={(e) => setConfirmPass(e.target.value)}
                            className="form-control p-3 text-end "
                            placeholder="تکرار رمز عبور"
                            style={{ direction: "rtl", backgroundColor: "#fadcdcff", fontSize: "16px" }}
                        />
                    </div>
                    <br/>
                    <div>
                        <input
                            type={"text"}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="شماره تلفن"
                            className="form-control p-3 text-end "
                            style={{ direction: "rtl", backgroundColor: "#fadcdcff", fontSize: "16px" }}
                            />
                    </div>
                    <br/>
                    <div>
                        <input
                            type={"text"}
                            onChange={(e) => setAddress(e.target.value)}
                            className="form-control p-3 text-end "
                            placeholder="آدرس"
                            style={{ direction: "rtl", backgroundColor: "#fadcdcff", fontSize: "16px" }}
                        />
                    </div>
                </div>
            </div>

            <div className="col-12 col-lg-8 mx-auto mt-4">
                <button
                    onClick={CheckHandler}
                    className="btn btn-card btn-outline-dark btn-light py-3 fw-semibold w-50 "
                    style={{
                        boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.51)",
                        transition: "all 0.3s ease-in-out",
                    }}
                >
                    ثبت نام
                </button>
            </div>

        </div>
    )
}

export default Register