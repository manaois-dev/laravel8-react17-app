import React, { useState, useEffect } from 'react';
import axios from '../api';
import { isAxiosError } from 'axios';
import { useNavigate } from 'react-router-dom';

type ValidationErrors = {
	full_name?: string;
	email?: string;
	roles?: string;
	general?: string;
};

export default function UserForm() {
	const [full_name, setFullName] = useState("")
	const [email, setEmail] = useState("")
	const [roles, setRoles] = useState<string[]>([]);
	const [rolesList, setRolesList] = useState<string[]>([]);
	const [errors, setErrors] = useState<ValidationErrors>({});
	
	useEffect(() => {
		const fetchRoles = async () => {
			try {
				const response = await axios.get('/roles');
				if (Array.isArray(response.data)) {
					const roleNames = response.data.map(role => role.name);
					setRolesList(roleNames);
				}
			} catch (error) {
				console.error('Error fetching roles:', error);
			}
		};

		fetchRoles();
	}, []);

	const handleRoleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const { value, checked } = event.target;

		setRoles((prevRoles) => {
			if (checked) {
				return [...prevRoles, value];
			} else {
				return prevRoles.filter((role) => role !== value);
			}
		});
	};

	const navigate = useNavigate();
	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		setErrors({});
		try {
			await axios.post('/users', {
				full_name,
				email,
				roles
			});

			navigate('/users');
		} catch (error: any) {
			if (isAxiosError(error)) {
				const errorData = error.response?.data;
				if (errorData?.errors && typeof errorData.errors === 'object') {
					setErrors(errorData.errors);
				} else if (errorData?.message) {
					setErrors({ general: errorData.message });
				} else {
					setErrors({ general: 'Validation failed.' });
				}
			}else {
				setErrors({ general: 'An unexpected error occurred.' });
			}
		}
	};

	return (
		<>
			<div className="container p-5" style={{ maxWidth: 800 }}>
				<div className="card">
					<div className="card-body d-flex flex-column">
						<div className="d-flex justify-content-between align-items-center">
							<h5 className="card-title mb-0">User Registration</h5>
							<button
								type="button"
								className="btn btn-sm btn-secondary m-0"
								onClick={() => navigate('/users')}
							>
								Back to List
							</button>
						</div>
						<hr />
						<form onSubmit={handleSubmit} autoComplete='off'>
							<div className="row">
								<div className="col-8">
									<div className="mb-3">
										<label htmlFor="full_name" className="form-label fw-bold">Full Name</label>
										<input
											id="full_name"
											className="form-control"
											name="full_name"
											value={full_name}
											onChange={(event) => setFullName(event.target.value)}
											placeholder="Full Name"
											required
										/>
										{errors.full_name && (
										<p style={{ color: 'red', margin: '4px 0' }}>{errors.full_name}</p>
										)}
									</div>
									<div className="mb-3">
										<label htmlFor="email" className="form-label fw-bold">Email</label>
										<input
											id="email"
											className="form-control"
											name="email"
											value={email}
											onChange={(event) => setEmail(event.target.value)}
											placeholder="Email"
											type="email"
											required
										/>
										{errors.email && (
										<p style={{ color: 'red', margin: '4px 0' }}>{errors.email}</p>
										)}
									</div>
								</div>

								<div className="col-4">
									<label className="form-label fw-bold">Assign Roles</label>
									{rolesList.map((role, index) => (
									<div key={role} className="form-check mb-2">
										<input
											type="checkbox"
											className="form-check-input"
											id={`role_${index}`}
											value={role}
											checked={roles.includes(role)}
											onChange={handleRoleChange}
										/>
										<label className="form-check-label" htmlFor={`role_${index}`}>
											{role}
										</label>
									</div>
									))}
								</div>
							</div>
							{errors.general && (
							<p style={{ color: 'red', margin: '8px 0' }}>{errors.general}</p>
							)}
							<button type="submit" className="btn btn-success m-2">Submit</button>
						</form>
					</div>
				</div>
			</div>
		</>
	);
}
