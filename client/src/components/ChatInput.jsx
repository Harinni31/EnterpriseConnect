import { useState } from "react";

function ChatInput({ sendMessage }) {

    const [message, setMessage] = useState("");

    const submit = () => {

        if (!message.trim()) return;

        sendMessage(message);

        setMessage("");

    };

    return (

        <div
            style={{
                display: "flex",
                padding: "15px"
            }}
        >

            <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                style={{
                    flex: 1,
                    padding: "10px"
                }}
            />

            <button
                onClick={submit}
                style={{
                    marginLeft: "10px"
                }}
            >

                Send

            </button>

        </div>

    );

}

export default ChatInput;