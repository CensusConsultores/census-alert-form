// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Estático puro. Sin adaptador: la landing se sirve desde Cloudflare Pages,
// que no ejecuta nada del lado del servidor.
//
// `site` no es decorativo: de ahí salen las URL absolutas del canonical, del
// og:url y del sitemap. Sin él, Astro genera rutas relativas y las redes
// sociales no pueden resolver la imagen de previsualización.
export default defineConfig({
  site: 'https://censusalert.com',
  output: 'static',
  // Una sola forma de URL (con barra final), igual en canonical, sitemap y enlaces:
  // Cloudflare Pages sirve /ruta/ y redirige /ruta, y Google no indexaba por la mezcla.
  trailingSlash: 'always',
  // El formulario se eliminó y todo se atiende por WhatsApp. La ruta se
  // redirige en vez de devolver 404: hay enlaces repartidos —correos,
  // QR impresos, marcadores— y romperlos pierde al cliente en el punto
  // exacto en el que iba a escribirnos.
  redirects: {
    '/formulario': 'https://wa.me/593978863448?text=' +
      encodeURIComponent('Hola, les escribo desde censusalert.com. Quisiera información sobre Census Alert.'),
  },
  // Fuera del sitemap lo que lleva noindex (descargar) y las pruebas: si el
  // sitemap pide indexar una página que dice noindex, Search Console lo marca
  // como conflicto.
  integrations: [sitemap({ filter: (u) => !/\/(descargar|prueba-3d)\/$/.test(u) })],
});
