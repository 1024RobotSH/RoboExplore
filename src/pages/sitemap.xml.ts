import type { APIRoute } from 'astro';

const pages = [
  '/', '/knowledge/', '/knowledge/category/control-theory/',
  '/knowledge/model-predictive-control/', '/blog/', '/blog/category/control-theory/',
  '/blog/mpc-introduction/', '/resources/', '/projects/',
  '/projects/imu-motion-recognition/', '/about/', '/404.html',
];

export const GET: APIRoute = () => {
  const urls = pages.map((path) =>
    `  <url><loc>https://1024RobotSH.github.io/RoboExplore${path}</loc></url>`
  ).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
