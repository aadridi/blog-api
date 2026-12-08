import { prisma } from './lib/prisma.js';

try {
	await prisma.$connect();
	console.log('Connexion à PostgreSQL réussie !');

	const users = await prisma.user.findMany();
	console.log('Utilisateurs :', users);
} catch (error) {
	console.error('Erreur de connexion :', error);
} finally {
	await prisma.$disconnect();
}
