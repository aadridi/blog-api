import { prisma } from '../lib/prisma.js';
import { comparePassword, hashPassword } from '../utils/password.js';
import AppError from '../utils/AppError.js';
import { generateToken } from '../utils/token.js';

export const registerUser = async ({ username, email, password }) => {
	const existingUser = await prisma.user.findFirst({
		where: {
			OR: [{ email: email }, { username: username }],
		},
	});
	if (existingUser) {
		if (existingUser.email === email) {
			throw new AppError('Email already exists.', 409);
		}
		if (existingUser.username === username) {
			throw new AppError('Username already exists.', 409);
		}
	}
	const hashedPassword = await hashPassword(password);
	const newUser = await prisma.user.create({
		data: {
			username: username,
			email: email,
			password: hashedPassword,
		},
	});
	const token = generateToken(newUser);
	return {
		user: {
			id: newUser.id,
			username: newUser.username,
			email: newUser.email,
			role: newUser.role,
		},
		token,
	};
};

export const loginUser = async ({ email, password }) => {
	const user = await prisma.user.findUnique({
		where: {
			email,
		},
	});
	if (!user || user.deletedAt !== null) {
		throw new AppError('Invalid email or password', 401);
	}
	const isPasswordValid = await comparePassword(password, user.password);
	if (!isPasswordValid) {
		throw new AppError('Invalid email or password', 401);
	}
	const token = generateToken(user);
	return {
		user: {
			id: user.id,
			username: user.username,
			email: user.email,
			role: user.role,
		},
		token,
	};
};
