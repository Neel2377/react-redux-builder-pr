import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUser, editUser, getAllUsers } from "../features/userSlice";
import { useNavigate } from "react-router-dom";
import "./Viewusers.css";

const Viewusers = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const users = useSelector((state) => state.users.users);

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteUser(id));
  };

  const handleEdit = (id) => {
    dispatch(editUser(id));
    navigate("/");
  };

  return (
    <>
      <div className="table-bg">
        <div className="container mt-0">
          <div className="row justify-content-center">
            <div className="col-12">
              <div className="users-container table-responsive">
                <table className="table users-table table-striped table-bordered table-hover text-center">
                  <caption className="caption-top text-center mb-3 text-black">
                    <h2>Users Data</h2>
                  </caption>

                  <thead>
                    <tr>
                      <th>Sr. No</th>
                      <th>Username</th>
                      <th>Email</th>
                      <th>Password</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {users && users.length > 0 ? (
                      users.map((user, index) => (
                        <tr key={user.id}>
                          <td>{index + 1}</td>
                          <td>{user.username}</td>
                          <td>{user.email}</td>
                          <td>{user.password}</td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-outline-danger me-2"
                              onClick={() => handleDelete(user.id)}
                            >
                              Delete
                            </button>

                            <button
                              type="button"
                              className="btn btn-outline-warning"
                              onClick={() => handleEdit(user.id)}
                            >
                              Edit
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td className="text-center" colSpan={5}>
                          No users found
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Viewusers;
