---
name: verify
description: "Comprueba un cambio en el formulario de Census Alert ejecutándolo de verdad y tratando de romperlo. Usar antes de entregar o publicar cualquier cambio de código, datos o diseño; no para cambios solo de documentación."
user-invocable: true
---

# Verificar el formulario de Census Alert

Sitio Astro (Node 22.12 o superior).

## Pasos

1. `npm run build` sin errores.
2. `npm run preview` y abrir la página en Chrome, en celular y en computadora.
3. Interceptar el envío a Google Apps Script y comprobar los datos que saldrían; no mandar registros reales a la hoja.

## Intentar romperlo

- Correo y cédula mal escritos, y aceptación de datos sin marcar.
- Doble clic y doble envío en cada botón nuevo: una sola operación.
- Campos vacíos, texto muy largo, tildes, ñ y comillas; montos con coma y con punto.
- Recargar a mitad del flujo, volver atrás y cortar la red.

## Reglas fijas

- Nunca se prueba a romper contra producción: nada de escribir en bases, correos, WhatsApp, push, pagos ni portales reales. Si un paso solo se puede comprobar allí, se marca NO VERIFICADO y se dice qué falta.
- Datos ficticios marcados con `ZZVERIFY`. Nada de cédulas, clientes ni claves reales.
- No se hace commit, push, merge ni despliegue: verificar no es publicar.
- Se detienen solo los servidores que esta verificación arrancó.
- Un error se corrige en su causa y se repite TODO el paso que falló, no solo la parte corregida.

## Informe

Una línea por paso: qué se ejecutó, qué mostró y VERDE, ROJO o NO VERIFICADO. Una prueba saltada o que no arrancó no es VERDE; se copia el error exacto. Sin haber ejecutado el cambio, no se dice que está listo.
