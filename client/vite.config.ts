import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import viteTsconfigPaths from "vite-tsconfig-paths";
import svgrPlugin from "vite-plugin-svgr";
import { resolve } from "path";

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), "");

	return {
		base: env.VITE_PUBLIC_URL,
		plugins: [react(), viteTsconfigPaths(), svgrPlugin()],
		server: {
			port: parseInt(env.VITE_PORT) || 3005,
			open: true,
			proxy: {
				["^/(?!app).*"]: {
					// do not proxy /app/** except /app/external/**, everything else is proxied
					target: env.VITE_API_SERVER,
					changeOrigin: true,
					secure: false
				}
			}
		},
		build: {
			sourcemap: true,
			chunkSizeWarningLimit: 800,
			rollupOptions: {
				input: {
					main: resolve(__dirname, "index.html")
				},
				output: {
					dir: resolve(__dirname, "./build"),
				}
			}
		},
		css: {
			devSourcemap: true
		},
		test: createTestConfig()
	};
});

function createTestConfig() {
	return {
		globals: true,
		environment: "jsdom",
		setupFiles: ["./src/setupTests.ts"],
		testTimeout: 60000,
		server: {
			deps: {
				inline: []
			}
		},
		coverage: {
			reporter: ["lcovonly"],
			exclude: ["node_modules/", "src/setupTests.ts"]
		}
	};
}
