/** @type {import('next').NextConfig} */
const nextConfig = {
  // The original site was a static Vite build deployed to GitHub Pages.
  // `output: 'export'` keeps that deploy model: `next build` emits a fully
  // static site into `out/` — push the contents of `out/` to the gh-pages
  // branch root to deploy (index.html + user-greeting/assets/...).
  output: "export",
  // Plain <img> tags (not next/image) to keep the original markup byte-for-byte.
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
