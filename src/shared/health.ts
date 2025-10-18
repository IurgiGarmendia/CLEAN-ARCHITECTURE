export function isHealthy() {
	return {
		status: 'ok',
		timestamp: new Date().toISOString(),
	} as const;
}

export type Health = ReturnType<typeof isHealthy>;
