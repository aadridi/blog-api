import jwt from 'jsonwebtoken';
import 'dotenv/config';

export const generateToken = (user) => {
	return jwt.sign({}, process.env.JWT_SECRET, {
		subject: String(user.id),
		expiresIn: '1h',
	});
};

export const verifyToken = (token) => {
	return jwt.verify(token, process.env.JWT_SECRET);
};
