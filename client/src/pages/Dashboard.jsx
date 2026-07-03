import { useEffect, useState } from "react";
import api from "../services/api";

import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";
import ChatInput from "../components/ChatInput";
import socket from "../services/socket";
import "../styles/dashboard.css";
function Dashboard() {

    const token = localStorage.getItem("token");

    const [profile, setProfile] = useState(null);
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);

    useEffect(() => {

        loadProfile();
        loadUsers();

    }, []);
    useEffect(() => {

    socket.on("newMessage", (message) => {

        if (
            selectedUser &&
            (
                message.senderId === selectedUser.id ||
                message.receiverId === selectedUser.id
            )
        ) {

            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    sender_id: message.senderId,
                    receiver_id: message.receiverId,
                    message: message.message
                }
            ]);

        }

    });

    return () => {

        socket.off("newMessage");

    };

}, [selectedUser]);


    const loadProfile = async () => {

        try {

            const res = await api.get("/users/profile", {

                headers: {
                    Authorization: `Bearer ${token}`
                }

            });

            setProfile(res.data.user);
            socket.emit("join", res.data.user.id);

        } catch (err) {

            console.log(err);

        }

    };

    const loadUsers = async () => {

        try {

            const res = await api.get("/users/all", {

                headers: {
                    Authorization: `Bearer ${token}`
                }

            });

            setUsers(res.data.users);

        } catch (err) {

            console.log(err);

        }

    };

    const selectUser = async (user) => {

        setSelectedUser(user);

        try {

            const res = await api.get(
                `/messages/conversation/${user.id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessages(res.data.messages);

        } catch (err) {

            console.log(err);

        }

    };

    const sendMessage = async (text) => {

        if (!selectedUser) return;

        try {

            await api.post(
                "/messages/send",
                {
                    receiverId: selectedUser.id,
                    message: text
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
    socket.emit("privateMessage", {

    senderId: profile.id,
    receiverId: selectedUser.id,
    message: text

});
            selectUser(selectedUser);

        } catch (err) {

            console.log(err);

        }

    };

    if (!profile) {

        return <h2>Loading...</h2>;

    }

    return (

        <div>

            <div
                style={{
                    height: "60px",
                    background: "#1976d2",
                    color: "white",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0 20px"
                }}
            >

                <h2>EnterpriseConnect</h2>

                <div>

                    Welcome {profile.name}

                    <button
                        style={{
                            marginLeft: "20px"
                        }}
                        onClick={() => {

                            localStorage.removeItem("token");

                            window.location.href="/";

                        }}
                    >

                        Logout

                    </button>

                </div>

            </div>

            <div
                style={{
                    display: "flex",
                    height: "calc(100vh - 60px)"
                }}
            >

                <Sidebar
                    users={users}
                    selectUser={selectUser}
                />

                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column"
                    }}
                >

                    {selectedUser ? (

                        <>

                            <h3
                                style={{
                                    padding: "15px"
                                }}
                            >

                                Chat with {selectedUser.name}

                            </h3>

                            <ChatBox
    messages={messages}
    currentUser={profile}
    selectedUser={selectedUser}
/>
                          

                            <ChatInput
                                sendMessage={sendMessage}
                            />

                        </>

                    ) : (

                        <h2
                            style={{
                                margin: "40px"
                            }}
                        >

                            Select a user to start chatting

                        </h2>

                    )}

                </div>

            </div>

        </div>

    );

}

export default Dashboard;