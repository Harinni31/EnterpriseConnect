function Sidebar({ users, selectUser }) {
    return (
        <div
            style={{
                width: "25%",
                borderRight: "1px solid #ddd",
                padding: "15px",
                overflowY: "auto"
            }}
        >
            <h3>Users</h3>

            {users.map((user) => (
                <div
                    key={user.id}
                    onClick={() => selectUser(user)}
                    style={{
                        padding: "12px",
                        border: "1px solid #ccc",
                        marginBottom: "10px",
                        cursor: "pointer",
                        borderRadius: "6px"
                    }}
                >
                    <b>{user.name}</b>

                    <br />

                    <small>{user.email}</small>
                </div>
            ))}
        </div>
    );
}

export default Sidebar;