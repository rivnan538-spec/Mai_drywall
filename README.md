# Mai Drywall — tablaroca en Puebla

Sitio estático de un solo oficio: **tablaroca**. Identidad Mai morado/dorado,
sin registros. El formulario y la calculadora mandan la solicitud a WhatsApp
`wa.me/522212526337`. Reutiliza la base de `~/workspace/mai-github/`
(estilos, patrón de formulario y foto opcional con vista previa).

## Qué incluye

- Catálogo visible agrupado (Muros y divisiones / Plafones y cajillos /
  Nichos, gabinetes y clósets / Entradas, arcos y reparaciones): tarjeta
  con galería de 4 imágenes, precios fijos y botón Cotizar por servicio.
- Buscador de servicios (con sinónimos, sin acentos).
- 11 servicios: muro una cara, muro dos caras, división de habitación,
  plafón liso, cajillo de luz indirecta, nicho/repisa, gabinete/clóset,
  entrada/arco, muro curvo, lambrín y reparación de huecos.
- Calculadora m²: muro una/dos caras (largo × alto) y plafón liso
  (largo × ancho), estimado «alrededor de» mano de obra y con material,
  enviable por WhatsApp o precargado en el formulario.
- Formulario: nombre, teléfono, dirección completa, CP, descripción,
  medidas, urgencia, fecha y foto opcional (vista previa; se adjunta en el
  chat de WhatsApp, no viaja en el enlace).
- Botón «Hablar con un asesor» en encabezado e inicio.

## Precios de la página (MXN, «alrededor de»)

| Servicio | Mano de obra | Con material aprox. |
|---|---:|---:|
| Muro una cara | $140/m² (decisión de Elioth) | ~$325/m² |
| Muro dos caras | $140/m² (decisión de Elioth) | ~$430/m² |
| División de habitación | igual que dos caras | ~$430/m²; puerta aparte, por cotizar |
| Plafón liso | $180–$220/m² | ~$340–$395/m² |
| Cajillo luz indirecta | $160–$250/ml (estimado nacional) | estimado en cotización (sin precio exacto inventado) |
| Lambrín (una cara) | $140/m² | ~$325/m² |
| Nicho/repisa | por cotizar | ejemplo nacional $1,500–$4,000/pieza sin desglose |
| Gabinete/clóset | por cotizar | ejemplo otra ciudad: clóset 2×2 m ~$8,240/pieza (Toluca) |
| Entrada/arco | por cotizar; referencia $250–$350/m² (Guadalajara) | referencia $430–$570/m² (Guadalajara) |
| Muro curvo | por cotizar; referencia $250–$350/m² (Guadalajara) | por cotizar |
| Reparación de huecos | por cotizar; ejemplo nacional $500–$1,500/pieza | parche ≤15 cm: ejemplo $300–$600/pieza |

Material (Home Depot México, 23 dic 2026, precio/existencia en Puebla no
verificados): una cara ~$185/m², dos caras ~$290/m², plafón ~$155/m² +
perímetro (~$174/m² en ejemplo 3×4 m). De ahí: 140+185≈325, 140+290≈430,
plafón 180–220 + 155–174 ≈ 340–395.

### Fuentes de precios

Investigaciones locales (23 dic 2026):
`~/workspace/mai-drywall-investigacion/precios-mano-obra.md` y
`materiales-homedepot.md`. Fuentes citadas ahí, entre otras:

- ConstruyamosH (Puebla): https://www.construyamosh.com/tablaroca-articulos/mano-de-obra-tablaroca-2026
- ConstruyamosH plafón: https://www.construyamosh.com/plafones/falso-plafon-liso-tablaroca
- Jobbing: https://www.jobbing.mx/precios/tablaroca-muros-plafones-precio-m2-mexico
- Cotifac (cajillo): https://cotifac.com/blog/precios-mano-obra-tablaroca-muros-falsos-2026
- PIESA (arco/curvo, Guadalajara): https://piesa.com.mx/blog/muros-curvos-con-tablaroca-y-durock-en-guadalajara-guia-tecnica-completa-mas-actual-piesa/
- Tutti (nicho/reparación): https://soytutti.com/mx/guias/cuanto-cobra-tablaroquero
- Habitissimo (clóset ejemplo): https://www.habitissimo.com.mx/presupuesto/instalar-tablaroca/estado-de-mexico/toluca
- Home Depot México (materiales): fichas citadas en `materiales-homedepot.md`
  (panel SKU 103065, poste 376228, canal 378632, compuesto 122605, cinta 343956).

Donde no hay dato Puebla solo mano de obra (nicho, gabinete/clóset, arco,
curvo, reparación), la página dice «por cotizar» y marca el ejemplo con su
ciudad/alcance. No se inventaron precios.

## Créditos de imágenes

Detalle completo en `assets/CREDITOS.md`: imagen principal + galería de 3 extra por servicio (`assets/galeria/<id>-2/3/4.jpg`), Pexels
(11) más hero, optimizadas a 800 px. Las 6 anteriores fueron reemplazadas.

## Estructura

```
index.html  manifest.webmanifest  .nojekyll
css/styles.css
js/catalogo.js   (servicios, precios, calculadora, WhatsApp)
js/app.js        (buscador, calculadora, formulario → WhatsApp)
assets/          (imágenes + CREDITOS.md)
sondeo-clientes.md
```

## Publicar en GitHub Pages (repo Mai_Drywall)

Si el repo `rivnan538-spec/Mai_Drywall` ya existe y es accesible, se suben
estos archivos a la rama `main` y se activa Pages desde `main` / raíz;
la URL sería https://rivnan538-spec.github.io/Mai_Drywall/

Si no existe, Elioth crea el repo (no se crea automáticamente):

1. En GitHub, **New repository**: nombre exacto `Mai_Drywall`, **Public**
   (Pages gratis exige repo público), sin README inicial.
2. Avisar a Aldous para subir los archivos de esta carpeta a `main`.
3. En el repo: **Settings → Pages → Build and deployment → Deploy from a
   branch → `main` / `(root)` → Save**.
4. Esperar el despliegue y abrir https://rivnan538-spec.github.io/Mai_Drywall/

Verificación local: `node --check js/app.js && node --check js/catalogo.js`
y servir la carpeta con cualquier servidor estático.

## Actualización 23 dic 2026 — precios fijos y visita técnica

- Precios **fijos por medida** (sin «alrededor de»): muro una cara
  $140/m² mano de obra, $325/m² con material; muro dos caras/división
  $140/m², $430/m² con material; lambrín igual que una cara; plafón
  $180–$220/m² mano de obra, $340–$395/m² con material (rango fijo por
  tipo); cajillo $160–$250/ml; muro curvo $250–$350/m² mano de obra.
  La calculadora da el total exacto según la medida ingresada.
- **Cotización personal con visita**: entradas/arcos, muebles,
  gabinetes/clósets, nichos/repisas y reparaciones complejas. Sin
  precio cerrado en la página; Elioth cotiza tras la visita.
- **Visita técnica — $100**: tarjeta visible en el catálogo y opción
  en el formulario. Incluye hoja con materiales y cantidades
  necesarias, cotización de costo del trabajo y tiempo de entrega.
  La solicitud llega por WhatsApp con dirección completa, fecha
  preferida y descripción del trabajo.

## Cómo reemplazar las imágenes (cuando Elioth pase las suyas)

Las imágenes actuales quedan por ahora. Para cambiarlas archivo por
archivo, sustituye el archivo en `assets/` conservando el mismo
nombre (formato JPG, ideal 800 px de ancho, peso ligero para celular):

| Archivo | Dónde se ve |
|---|---|
| `assets/hero-tablaroca.jpg` | Portada y tarjeta de visita técnica |
| `assets/muro-una-cara.jpg` | Muro a una cara |
| `assets/muro-dos-caras.jpg` | Muro a dos caras y galería |
| `assets/division-habitacion.jpg` | División de habitación |
| `assets/plafon-liso.jpg` | Plafón liso |
| `assets/cajillo-luz.jpg` | Cajillo luz indirecta y galería |
| `assets/nicho-repisa.jpg` | Nicho/repisa y galería |
| `assets/gabinete-closet.jpg` | Gabinete/clóset y galería |
| `assets/entrada-arco.jpg` | Entrada o arco |
| `assets/muro-curvo.jpg` | Muro curvo |
| `assets/lambrin.jpg` | Lambrín |
| `assets/reparacion-huecos.jpg` | Reparación de huecos |
| `assets/logo-mai.jpg` / `assets/banner-mai.jpg` | Logo Mai |

Si el nombre cambia, actualiza la ruta `imagen:` del servicio en
`js/catalogo.js`. Tras reemplazar, sube los archivos al repo
`Mai_drywall` y verifica la página viva. Actualiza
`assets/CREDITOS.md` con el origen de cada imagen nueva.


Para reemplazar la galería de un trabajo: sustituye
`assets/galeria/<id>-2.jpg`, `-3.jpg` y `-4.jpg` conservando nombres,
o edita la lista `galeria:` del servicio en `js/catalogo.js`.
