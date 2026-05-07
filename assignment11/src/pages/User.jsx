import { users } from "../data/users";
import UserCard from "../components/UserCard";

function User() {
  return (
    <div className="page users-page">
      <h1>Users</h1>
      <p>Meet our team members. Click on any user to view their full profile.</p>
      <div className="users-grid">
        {users.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default User;