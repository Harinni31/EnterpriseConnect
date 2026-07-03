function Sidebar({ users, selectUser }) {
    return (
        <div className="sidebar">

            <div className="sidebar-header">

                <h3>EnterpriseConnect</h3>

                <input
                    className="search-box"
                    placeholder="Search users..."
                />

            </div>

            <div className="user-list">

                {users.map((user) => (

                    <div
                        key={user.id}
                        className="user-card"
                        onClick={() => selectUser(user)}
                    >

                        <div className="avatar">

                            {user.name.charAt(0).toUpperCase()}

                        </div>

                        <div className="user-info">

                            <h5>{user.name}</h5>

                            <small>{user.email}</small>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Sidebar;