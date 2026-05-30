import { useAuth } from "../context/AuthContext";
import RoleCard from "../components/RoleCard";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div>
      <h1>Team Operations Dashboard</h1>

      <p>
        Hello {user?.username}, your access level is{" "}
        <strong>{user?.role}</strong>
      </p>

      <div className="dashboard-grid">
        {user?.role === "Admin" && (
          <>
            <RoleCard
              title="System Analytics"
              description="Monitor platform activity and user reports."
              accent="#ff4d4f"
            />

            <RoleCard
              title="Permission Controls"
              description="Manage account permissions and approvals."
              accent="#722ed1"
            />
          </>
        )}

        {user?.role === "Editor" && (
          <>
            <RoleCard
              title="Content Studio"
              description="Draft and edit articles before publishing."
              accent="#1677ff"
            />

            <RoleCard
              title="Revision Queue"
              description="Track pending content updates."
              accent="#13c2c2"
            />
          </>
        )}

        {user?.role === "Viewer" && (
          <>
            <RoleCard
              title="Monthly Reports"
              description="Access view-only performance reports."
              accent="#52c41a"
            />

            <RoleCard
              title="Insights Feed"
              description="Read platform summaries and updates."
              accent="#faad14"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
