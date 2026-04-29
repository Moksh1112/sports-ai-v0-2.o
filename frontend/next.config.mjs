/** @type {import('next').NextConfig} */
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const _absRoot = path.resolve(__dirname)
// Turbopack may prefer POSIX-style paths; normalize backslashes to forward slashes on Windows.
const absRoot = _absRoot.replace(/\\\\/g, '/')

const nextConfig = {
  // Ensure Turbopack uses the frontend folder as the workspace root.
  turbopack: { root: absRoot },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
