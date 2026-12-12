import { useState } from "react"

const AddAdmin = () => {
    const [name, setName] = useState("")

    const CheckHandler = async () => {
        if (!name) {
            alert("نام کاربری خالی است")
            return
        }
        if (name.length < 4) {
            alert("نام کاربری باید حداقل ۴ کاراکتر باشند")
            return
        }
        try {
            const token = localStorage.getItem("authToken")
            const res = await fetch("http://localhost:5000/auth/make-admin", {
                method: "PUT",
                headers: { "Content-type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify({ username: name })
            })
            const data = await res.json()
            if (!res.ok) {
                alert(data.message)
                return
            }
            alert("کاربر با موفقیت به ادمین تبدیل شد")
            setName("")
        } catch (error) {
            alert("ارتباط با سرور برقرار نشد");
            console.log(error.message);
        }

    }

    return (
        <div className="w-75 container rounded-5 my-2 p-4 bg-danger">

            <h2 className="my-3 shadow-lg fw-bold bg-light rounded-4 p-3 col-12 col-lg-8 mx-auto">
                افزودن ادمین
            </h2>

            <div className="col-12 col-lg-8 mx-auto mt-3">
                <input
                    onChange={(e) => setName(e.target.value)}
                    className="form-control p-3 mt-4"
                    placeholder="نام کاربری ادمین جدید را وارد کنید"
                    style={{ textAlign: "right", direction: "rtl", backgroundColor: "#fadcdcff", fontSize: "16px" }}
                />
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
                    ثبت نام ادمین
                </button>
            </div>

        </div>
    )
}
export default AddAdmin