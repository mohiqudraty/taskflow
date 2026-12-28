import { sql } from "drizzle-orm";
import { app } from "./app";
import { env } from "./config/env";
import { db } from "./db";

const bootstrap = async () => {
	try {
		await db.execute(sql.raw("select 1"));
		console.log("Database connected successfully");
	} catch (error) {
		console.error("Failed to connect to the database:", error);
		process.exit(1);
	}

	app.listen(env.PORT, (err) => {
		if (err) {
			console.error("Failed to start server:", err);
			process.exit(1);
		}
		console.log(`Server running on http://localhost:${env.PORT}`);
	});
};

bootstrap();
