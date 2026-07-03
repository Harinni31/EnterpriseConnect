function ChatBox({ messages, currentUser, selectedUser }) {

    return (

        <div className="chat-body">

            {messages.length === 0 && (

                <center>

                    <h4>No messages yet</h4>

                </center>

            )}

            {messages.map((msg) => (

                <div
                    key={msg.id}
                    className={
                        msg.sender_id === currentUser.id
                            ? "message right"
                            : "message left"
                    }
                >

                    <div className="bubble">

                        <strong>

                            {
                                msg.sender_id === currentUser.id
                                    ? "You"
                                    : selectedUser.name
                            }

                        </strong>

                        <br />

                        {msg.message}

                    </div>

                </div>

            ))}

        </div>

    );

}

export default ChatBox;