import { registerUser, loginUser } from '../services/authService.js';

export const register = async (req, res, next) => {
	try {
		const userRegistered = await registerUser(req.body);
		res.status(201).json(userRegistered);
	} catch (error) {
		next(error);
	}
};

export const login = async (req, res, next) => {
	try {
		const userLoggedIn = await loginUser(req.body);
		res.status(200).json(userLoggedIn);
	} catch (error) {
		next(error);
	}
};
