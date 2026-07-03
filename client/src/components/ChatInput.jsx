import { useState } from "react";

function ChatInput({ sendMessage }) {

    const [message, setMessage] = useState("");

    const submit = () => {

        if (!message.trim()) return;

        sendMessage(message);

        setMessage("");

    };

    return (

        <div className="chat-input">

            <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                onKeyDown={(e) => {

                    if (e.key === "Enter") {

                        submit();

                    }

                }}
            />

            <button
                className="btn btn-primary"
                onClick={submit}
            >

                Send

            </button>

        </div>

    );

}

export default ChatInput;