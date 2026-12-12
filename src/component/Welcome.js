import { faClose } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useEffect, useState } from "react"

export const Welcome = () => {
    const [showWelcome, setShowWelcome] = useState()
    
    const userData = JSON.parse(localStorage.getItem('userData') || 'null');

    useEffect(() => {
        const data = localStorage.getItem("show_app_intro")
        setShowWelcome(JSON.parse(data) ?? true)
        console.log(data);
    }, [])
    const onHideWelcome = () => {
        setShowWelcome()
        localStorage.setItem("show_app_intro", "false")
    }

    return (
        <>
            {showWelcome && (userData?.username === "aldmin" && userData?.username) &&
                <div className="container ">
                    <div className="rounded bg-primary text-white my-3">
                        <FontAwesomeIcon onClick={() => onHideWelcome()} icon={faClose} className="float-end m-2 btn-sm btn btn-danger" />
                        <div className="p-4">Welcome</div>
                    </div>
                </div>
            }
        </>
    )
}