import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import svgrPlugin from "vite-plugin-svgr";
import path from "path";

// https://vite.dev/config/
export default defineConfig((config) => {
	const env = loadEnv(config.mode, process.cwd(), "");

	return {
		resolve: {
			alias: {
				"@": path.join(__dirname, "src"),
			},
		},

		plugins: [
			react(),
			tailwindcss(),
			svgrPlugin({
				svgrOptions: {},
			}),
		],
		server: {
			port: Number(env.DEV_PORT) || 5000,
			cors: false,
		},
	};
});
