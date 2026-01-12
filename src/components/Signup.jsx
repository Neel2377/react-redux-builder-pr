import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createUser, updateUser } from "../features/userSlice";
import "./Signup.css";

const Signup = () => {
  const [user, setUser] = useState({});
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const { editData } = useSelector((state) => state.users);

  useEffect(() => {
    if (editData) {
      setUser(editData);
    }
  }, [editData]);

  const validate = () => {
    const newErrors = {};

    if (!user.username?.trim()) {
      newErrors.username = "Username is required";
    }
    if (!user.email?.trim()) {
      newErrors.email = "Email is required";
    }
    if (!user.password?.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({ ...user, [name]: value });

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    dispatch(createUser(user));
    setUser({});
    setErrors({});
  };

  return (
    <>
      <div className="bg">
        <div className="container">
          <div className="row justify-content-center mt-5">
            <div className="col-md-4">
              <form
                method="post"
                onSubmit={handleSubmit}
                className="signup-container signup-form border border-1 border-dark-subtle rounded-5 p-5"
              >
                <h2 className="text-center mb-3">Sign Up</h2>

                <div className="mb-3">
                  <label htmlFor="username" className="form-label">
                    Username :
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={user.username || ""}
                    onChange={handleChange}
                    id="username"
                    className="form-control"
                  />
                  {errors.username && (
                    <div className="form-text text-danger">
                      {errors.username}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Email :
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={user.email || ""}
                    onChange={handleChange}
                    id="email"
                    className="form-control"
                  />
                  {errors.email && (
                    <div className="form-text text-danger">{errors.email}</div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label">
                    Password :
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={user.password || ""}
                    onChange={handleChange}
                    id="password"
                    className="form-control"
                  />
                  {errors.password && (
                    <div className="form-text text-danger">
                      {errors.password}
                    </div>
                  )}
                </div>

                {editData?.id ? (
                  <button
                    type="button"
                    onClick={() => dispatch(updateUser(user))}
                    className="btn btn-primary w-100"
                  >
                    Update
                  </button>
                ) : (
                  <button type="submit" className="btn btn-primary w-100">
                    Sign Up
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
