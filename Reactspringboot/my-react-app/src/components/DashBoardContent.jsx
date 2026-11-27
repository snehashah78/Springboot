function DashboardContent({ username, role }) {
  return (
    <div>
      <h1>
        Welcome {username}
      </h1>

      <h2>
        You are a {role}
      </h2>
    </div>
  );
}

export default DashboardContent;