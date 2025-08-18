import { useEffect, useState } from 'react';
import axios from '../api';
import { useNavigate } from 'react-router-dom';
import React from 'react';

type Role = {
	id: number;
	name: string;
};

interface User {
	id: number;
	full_name: string;
	email: string;
	roles: Role[];
}

export default function UserList() {
	const navigate = useNavigate();
	
	const [rolesList, setRolesList] = useState<Role[]>([]);
	const [users, setUsers] = useState<User[]>([]);
	const [selectedRole, setSelectedRole] = useState<Role | 'All'>('All');
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchRoles = async () => {
			try {
				const response = await axios.get('/roles');
				if (Array.isArray(response.data)) {
					setRolesList(response.data); 
				}
			} catch (error) {
				console.error('Error fetching roles:', error);
			}
		};

		fetchRoles();
	}, []);

	useEffect(() => {
		const fetchUsers = async () => {
			setError(null);

			try {
				const url =
				selectedRole === 'All'
					? '/users'
					: `/users?role=${encodeURIComponent(selectedRole.name)}`;
				const response = await axios.get<User[]>(url);
				setUsers(response.data);
			} catch (err) {
				setError('Failed to load users');
				console.error(err);
			}
		};

		fetchUsers();
	}, [selectedRole]);

	return (
		<>
  <div className="container p-5" style={{ maxWidth: 800 }}>
    <div className="card">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center">
          <h5 className="card-title mb-0">User List</h5>
		  <button
			type="button"
			className="btn btn-sm btn-primary m-0"
			onClick={() => navigate('/')}
			>
      Add User
    </button>
        </div>

        <hr />

        {/* Filter */}
        <div className="mb-3">
          <label htmlFor="roleFilter" className="form-label fw-bold">
            Filter by role:
          </label>
          <select
            id="roleFilter"
            className="form-select"
            value={selectedRole === 'All' ? 'All' : selectedRole.name}
            onChange={(e) => {
              const selected = e.target.value;
              if (selected === 'All') {
                setSelectedRole('All');
              } else {
                const matched = rolesList.find((r) => r.name === selected);
                if (matched) setSelectedRole(matched);
              }
            }}
          >
            <option value="All">All</option>
            {rolesList.map((role) => (
              <option key={role.id} value={role.name}>
                {role.name}
              </option>
            ))}
          </select>
        </div>

        {/* Error */}
        {error && <div className="alert alert-danger">{error}</div>}

        {/* User Table or No Users message */}
        {!error && (
          <>
            {users.length === 0 ? (
              <p>No users found for role "{selectedRole === 'All' ? 'All' : selectedRole.name}".</p>
            ) : (
              <table className="table table-bordered table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Roles</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.full_name}</td>
                      <td>{user.email}</td>
                      <td>{user.roles.map((r) => r.name).join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      </div>
    </div>
  </div>
</>

	);
}
