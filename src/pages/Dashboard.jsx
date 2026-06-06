function Dashboard() {
  return (
    <div>
      <h1>Worker Connect Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <div className="card">
          <h2>Workers</h2>
          <p>Registered workers available</p>
        </div>

        <div className="card">
          <h2>Jobs</h2>
          <p>Available job opportunities</p>
        </div>

        <div className="card">
          <h2>Employers</h2>
          <p>Post and manage jobs</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;