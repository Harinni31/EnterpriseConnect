function ChatBox({ messages, currentUser, selectedUser }) {
  return (
    <div
      style={{
        flex: 1,
        padding: "20px",
        height: "450px",
        overflowY: "auto",
        borderBottom: "1px solid #ddd"
      }}
    >
      {messages.length === 0 && <p>No messages yet.</p>}

      {messages.map((msg) => (
        <div key={msg.id} style={{ marginBottom: "15px" }}>
          <b>
            {msg.sender_id === currentUser.id ? "You" : selectedUser.name}
          </b>

          <br />

          {msg.message}
        </div>
      ))}
    </div>
  );
}

export default ChatBox;