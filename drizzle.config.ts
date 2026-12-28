import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
	out: "./drizzle",
	schema: "./src/schema/users.ts",
	dialect: "postgresql",
	dbCredentials: {
		// biome-ignore lint: this is a definitely a string
		url: process.env.DATABASE_URL!,
	},
});
