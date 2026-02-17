import axios from "axios";
import { useState, useEffect } from "react";
import { UserContext } from "./UserContext";

export default function UserContextProvider({ children }) {

    const [user, setUser] = useState(null);

    async function getUserData() {
        try {
            const { data } = await axios.get(
                "https://linked-posts.routemisr.com/users/profile-data",
                {
                    headers: {
                        token: localStorage.getItem("token")
                    }
                }
            );
            console.log(data)
            if (data.message === "success") {
                setUser(data.user);
            }

        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        if (localStorage.getItem("token")) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            getUserData();
        }
    }, []);

    return (
        <UserContext.Provider value={{ user, setUser, getUserData }}>
            {children}
        </UserContext.Provider>
    );
}
