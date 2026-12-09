const errorHandler = (err, req, res, next) => {
	// Si les headers ont déjà été envoyés, on délègue à Express
	if (res.headersSent) {
		return next(err);
	}

	// Erreur opérationnelle : contrôlée par notre application
	if (err.isOperational) {
		return res.status(err.statusCode).json({
			status: err.status,
			message: err.message,
		});
	}

	// Erreur inattendue : détails uniquement côté serveur
	console.error('Unexpected error:', err);

	return res.status(500).json({
		status: 'error',
		message: 'Internal server error',
	});
};

export default errorHandler;
