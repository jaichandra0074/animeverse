import { useEffect, useState } from "react";
import api from "../services/api";

function ManageUsers() {

  const [users, setUsers] =
    useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {

    try {

      const response =
        await api.get("/users");

      setUsers(response.data);

    } catch (error) {

      console.log(error);

    }

  }

  async function deleteUser(id) {

    const confirmDelete =
      window.confirm(
        "Delete User?"
      );

    if (!confirmDelete) return;

    try {

      await api.delete(
        `/users/${id}`
      );

      fetchUsers();

    } catch (error) {

      console.log(error);

    }

  }

  return (

    <div className="admin-page">

      <h1>
        Manage Users
      </h1>

      {users.length === 0 ? (
        <h3>No Users Found</h3>
      ) : (

        users.map(user => (

          <div
            key={user.id}
            className="order-card"
          >

            <h3>
              {user.name}
            </h3>

            <p>
              {user.email}
            </p>

            <button
              className="remove-btn"
              onClick={() =>
                deleteUser(user.id)
              }
            >
              Delete User
            </button>

          </div>

        ))

      )}

    </div>

  );

}

export default ManageUsers;