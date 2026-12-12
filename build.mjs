import { createRequire } from 'node:module'
import { resolve, extname } from 'node:path'

// Resolve within the project without scanning restricted parent directories.
const localFiles = {
  name: 'local-files',
  setup(builder) {
    builder.onResolve({ filter: /.*/ }, ({ path, importer }) => {
      if (!importer) return { path: resolve(path), namespace: 'local' }
      const file =
        path.startsWith('.') && !extname(path) && importer.endsWith('.jsx')
          ? path + '.jsx'
          : path
      return { path: createRequire(importer).resolve(file), namespace: 'local' }
    })
    builder.onLoad({ filter: /.*/, namespace: 'local' }, async ({ path }) => ({
      contents: await readFile(path, 'utf8'),
      loader: extname(path).slice(1),
      watchFiles: [path],
    }))
  },
}
import { build, context } from 'esbuild'
import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises'

const dev = process.argv.includes('--serve')
const config = {
  entryPoints: ['src/main.jsx'],
  outfile: 'dist/portfolio.js',
  bundle: true,
  plugins: [localFiles],
  jsx: 'automatic',
  minify: !dev,
  sourcemap: dev,
  define: {
    'process.env.NODE_ENV': JSON.stringify(dev ? 'development' : 'production'),
  },
}
await mkdir('dist', { recursive: true })
const html = await readFile('index.html', 'utf8')
await writeFile(
  'dist/index.html',
  html.replaceAll('dist/portfolio.', 'portfolio.'),
)
const images = ['portrait.jpg', 'backend.png', 'cyborg.png']
for (const file of images) {
  await copyFile(file, 'dist/' + file)
}
if (dev) {
  const server = await context(config)
  await server.watch()
  const { port } = await server.serve({
    servedir: 'dist',
    host: '127.0.0.1',
    port: 5173,
  })
  console.log('http://127.0.0.1:' + port)
} else {
  await build(config)
  // Support hosts that still use public as their default output directory.
  const files = ['index.html', 'portfolio.js', 'portfolio.css', ...images]
  await mkdir('public', { recursive: true })
  await Promise.all(files.map(file => copyFile('dist/' + file, 'public/' + file)))
  console.log('Production site ready in dist/ and public/')
}
