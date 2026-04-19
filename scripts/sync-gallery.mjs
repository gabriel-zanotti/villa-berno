import { readdir, copyFile, mkdir } from 'node:fs/promises'
import { extname, join } from 'node:path'

const root = process.cwd()
const galleryDir = join(root, 'src', 'assets', 'images', 'gallery')
const allowed = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])
const ignore = new Set([
  '.gitignore',
  'package.json',
  'package-lock.json',
  'vite.config.js',
  'eslint.config.js',
  'README.md',
  'index.html',
])

await mkdir(galleryDir, { recursive: true })

const entries = await readdir(root, { withFileTypes: true })
let copied = 0

for (const entry of entries) {
  if (!entry.isFile()) continue
  if (ignore.has(entry.name)) continue

  const ext = extname(entry.name).toLowerCase()
  if (!allowed.has(ext)) continue

  await copyFile(join(root, entry.name), join(galleryDir, entry.name))
  copied += 1
}

console.log(`sync:gallery -> ${copied} imagem(ns) copiadas para src/assets/images/gallery`) 
