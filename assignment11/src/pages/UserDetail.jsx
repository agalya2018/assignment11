import { useParams, useNavigate } from "react-router";
import { users } from "../data/users";

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return (
      <div className="page not-found-page">
        <h1>❌ User Not Found</h1>
        <p>No user exists with ID: {id}</p>
        <button className="btn btn-primary" onClick={() => navigate("/users")}>Back to Users</button>
      </div>
    );
  }

  return (
    <div className="page user-detail-page">
      <button className="btn btn-secondary back-btn" onClick={() => navigate(-1)}>← Back</button>
      <div className="user-detail-card">
        <div className="avatar large">{user.name.charAt(0)}</div>
        <h1>{user.name}</h1>
        <span className="role-badge">{user.role}</span>
        <p className="bio">{user.bio}</p>
        <div className="user-info">
          <p>📧 {user.email}</p>
          <p>🆔 User ID: {user.id}</p>
        </div>
      </div>
    </div>
  );
}

export default UserDetail;