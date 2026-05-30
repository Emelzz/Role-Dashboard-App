const Settings = () => {
  return (
    <div className="card">
      <h1>Admin Settings</h1>

      <p>Only Admin users can access this page.</p>

      <ul>
        <li>Manage global permissions</li>
        <li>Configure workflows</li>
        <li>Review system logs</li>
      </ul>
    </div>
  );
};

export default Settings;
