# Lima Makers Studio 3D · Sitio web

Sitio web de Lima Makers Studio 3D y su unidad profesional LMS 3D.

**Estado:** borrador en construcción (las páginas llevan `noindex` para que Google no las muestre).

## Páginas

| Archivo | Qué es |
| --- | --- |
| `index.html` | Portada temporal "en construcción" |
| `contacto.html` | Formulario de requerimientos conectado a Google Sheets |

## Formulario de requerimientos

1. Cada envío se guarda en la hoja de Google *Lima Makers Studio 3D - Requerimientos web* y llega un aviso por correo.
2. El receptor es el script `apps-script/Codigo.gs` (Google Apps Script, implementado como aplicación web).
3. La URL de la aplicación web (termina en `/exec`) se pega en `contacto.html`, en la constante `SCRIPT_URL`.

Parámetros opcionales del enlace al formulario:
- `?servicio=impresora` preselecciona "¿Qué necesitas?" (busca el texto en las opciones).
- `?origen=personalizados` registra la página de origen.
