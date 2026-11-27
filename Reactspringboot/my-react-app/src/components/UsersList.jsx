function UsersList() {

  const users = [
    user
   // "Rahul",
   // "Priya",
   // "Amit"
  ];

  return (
    <div>
      <h2>Users</h2>

      {users.map((user,index)=>(
        <p key={index}>{user}</p>
      ))}
    </div>
  );
}

export default UsersList;