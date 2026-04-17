import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';
import svgr from 'vite-plugin-svgr';
import { resolve } from 'path';

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), '');

	return {
		plugins: [
			react(),
			svgr({
				include: '**/*.svg',
				svgrOptions: {
					exportType: 'named',
					namedExport: 'ReactComponent',
				},
			}),
		],
		resolve: {
			alias: {
				shared: resolve(__dirname, 'src/shared'),
				entities: resolve(__dirname, 'src/entities'),
				features: resolve(__dirname, 'src/features'),
				widgets: resolve(__dirname, 'src/widgets'),
				pages: resolve(__dirname, 'src/pages'),
				app: resolve(__dirname, 'src/app'),
			},
		},
		define: {
			'process.env.NODE_ENV': JSON.stringify(mode),
			'process.env.API_URL': JSON.stringify(env.API_URL),
		},
		build: {
			outDir: 'dist/vite',
			emptyOutDir: false,
		},
	};
});
