import { generateToken, verifyToken } from './utils/token.js';

const testUser = {
	id: 42,
};

const token = generateToken(testUser);

console.log('Generated token:', token);

const decodedToken = verifyToken(token);

console.log('Decoded token:', decodedToken);
console.log('User ID:', decodedToken.sub);
