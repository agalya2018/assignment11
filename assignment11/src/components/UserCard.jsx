import { Link } from "react-router";

function UserCard({ user }) {
  return (
    <div className="user-card">
      <div className="avatar">{user.name.charAt(0)}</div>
      <h3>{user.name}</h3>
      <p className="role">{user.role}</p>
      <p className="email">{user.email}</p>
      <Link to={`/users/${user.id}`} className="view-btn">View Profile</Link>
    </div>
  );
}

export default UserCard;