import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";

function Crud() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    FetchUsers();
  }, []);

  const FetchUsers = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error Loading Users");
    }
  };

  const AddUsers = async (userData) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        }
      );
      const newUser = await response.json();
      setUsers([...users, { ...newUser, id: Date.now() }]);
    } catch (error) {
      console.error("Error Adding User");
    }
  };

  const UpdateUsers = async (userData) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${userData.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        }
      );
      const updateUser = await response.json();
      setUsers(
        users.map((user) =>
          user.id === userData.id ? { ...updateUser, id: userData.id } : user
        )
      );
      setEditingUser(null);
    } catch (error) {
      console.error("Error Updating User");
    }
  };

  const DeleteUsers=async(userID)=>{
    try{
        
        await fetch(`https://jsonplaceholder.typicode.com/users,${userID}`,{
            method:"DELETE",
        });
        setUsers(users.filter(user=> user.id!==userID))
    }
    catch(error)
    {
        console.error("Error Loading Users");
    }
  }
  return (
    <div className="app">
        <header className="app-header">
            <h1>User Management CRUD App.</h1>
        </header>

        <main className="app-content">
            <UserForm 
              onCreateUser={AddUsers}
              onUpdateUser={UpdateUsers}
              
            />

            <UserList />
        </main>
    </div>
  );
}

export default Crud;
