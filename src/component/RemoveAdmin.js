import { useContext, useEffect, useState } from "react"
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const RemoveAdmin = () => {
    const [admins, setAdmins] = useState([])
    const token = localStorage.getItem("authToken")
    const {logout, user} =  useContext(AuthContext);
    const navigate = useNavigate()

    const Remove = async (username)=>{
        try {
            if (admins.length === 1) {
                alert("ادمین آخر حذف نمیشود")
                return
            }
            const res =await fetch("http://localhost:5000/auth/remove-admin",{
                method:"PUT",
                headers:{"Content-Type": "application/json", Authorization: `Bearer ${token}`},
                body: JSON.stringify({username: username})
            })
            const data =await res.json()
            if (!res.ok) {
                alert(data.message)
                return
            }
            setAdmins(prev=> prev.filter(admin=> admin.username !== username))
            alert("ادمین با موفقیت حذف شد")
            if (user.username === username) {
                logout()
                navigate("/")
                return
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        const getAdmin = async () => {
            try {
                const res = await fetch("http://localhost:5000/auth/admins", {
                    method: "GET",
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await res.json()
                if (!res.ok) {
                    alert(data.message)
                    return
                }
                setAdmins(data)
            } catch (error) {
                console.log(error);
            }
        }
        getAdmin()
    }, [])

    return (
        <>
            {admins.map((admin) => {
                return (
                    <>
                        <div className="d-flex position-relative w-50 bg-success shadow text-white mx-auto fw-bold rounded mt-2" key={admin._id}>
                            <p className="w-100 pt-3" >{admin.username}</p>
                            <button onClick={()=>Remove(admin.username)} className="btn fw-bold m-1 position-absolute btn-danger justify-content-center align-items-center d-flex " style={{ width: "25px", height: "25px" }}>x</button>
                        </div>
                    </>
                )
            })}
        </>
    )

}

export default RemoveAdmin