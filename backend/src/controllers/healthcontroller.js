import { prisma } from '../lib/prisma.js';

export const getHealth = async (req, res) => {
	await prisma.$queryRaw`SELECT 1`;

	res.status(200).json({
		status: 'ok',
		database: 'connected',
	});
};
