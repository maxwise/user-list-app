import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return (
    <div className="user-list-container">
      <h2>👥 List of Users</h2>
      
      {listOfUser.length === 0 ? (
        <p>Loading users...</p>
      ) : (
        <div className="users-grid">
          {listOfUser.map((user) => (
            <div key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p><strong>Username:</strong> {user.username}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Company:</strong> {user.company.name}</p>
              <p><strong>Website:</strong> {user.website}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;