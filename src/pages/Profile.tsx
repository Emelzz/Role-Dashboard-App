import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="card">
      <h1>User Profile</h1>

      <p>
        <strong>Username:</strong> {user?.username}
      </p>

      <p>
        <strong>Role:</strong> {user?.role}
      </p>

      <p>This profile page is protected and only accessible after login.</p>
    </div>
  );
};

export default Profile;
