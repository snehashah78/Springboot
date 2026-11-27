function AdminList() {

  const admins = [
    "Sneha",
    "Rohit"
  ];

  return (
    <div>
      <h2>Admins</h2>

      {admins.map((admin,index)=>(
        <p key={index}>{admin}</p>
      ))}
    </div>
  );
}

export default AdminList;