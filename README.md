# Mai — Tablaroca en Puebla

Sitio estático, texto corto. Sin nombre personal en la página.
Solamente Puebla. Cotización por WhatsApp `wa.me/522212526337`.

Repo: `rivnan538-spec/Mai_drywall` · Vivo: https://rivnan538-spec.github.io/Mai_drywall/

## Estructura de la página (29 dic 2026, noche)

1. Hero: «Tablaroca en Puebla», descripción corta, foto de techo falso en
   proceso con luminarias, badge «Solamente Puebla» abajo
   dentro del recuadro.
2. **Visita técnica hasta arriba**: «Primero hay que tomar medidas.
   Visita técnica por $150. Te entrego tu cotización con material
   preciso que se va a ocupar, medidas y volumen total de área a
   trabajar, y una cotización final con mano de obra y con material,
   con una vigencia de 15 días. Sin sorpresas después: pagas lo que se
   te dijo.» Todo trabajo requiere visita técnica: muros $100,
   techos/plafones $120, nichos/clósets/gabinetes $150, general $150;
   se toma a cuenta de la cotización si se realiza el trabajo. Sin
   promesa de tiempos.
3. «¿Ya tienes tus medidas?» — solo 5 servicios, una frase corta y precio
   fijo por m² cada uno. Clic → formulario (medidas, foto, dirección
   completa, código postal, **urgencia: De inmediato / Esta semana /
   Este mes**) → WhatsApp.
4. Calculadora corta: muro una/dos caras y techo falso.

## Precios fijos (MXN, mano de obra, pintura aparte)

| Servicio | Mano de obra | Con material |
|---|---:|---:|
| Muro una cara | $100/m² | $285/m² |
| Muro dos caras | $120/m² | $410/m² |
| Techo falso / plafón | $200/m² | $360–$375/m² |
| Nichos / gabinetes TV | $500/m² de frente | según cotización |
| Clóset | $500/m² frontal | según cotización |
| Visita técnica | muros **$100** · techos/plafones **$120** · nichos/clósets/gabinetes **$150** · general **$150** (se toma a cuenta si se realiza el trabajo) | — |

Fuera del catálogo visible por ahora: cajillo, lambrín, división, curvo,
entradas y reparaciones. Sus imágenes viejas siguen en `assets/` sin uso.

## Imágenes

Las de servicios y hero son las enviadas el 29 dic 2026 (catálogo
WhatsApp), rotuladas «Foto de referencia»; no se afirma que sean obras
propias terminadas.

| Archivo | Dónde |
|---|---|
| `assets/hero-plafon-proceso.jpg` | Hero (techo falso en proceso) |
| `assets/techo-falso.jpg` | Techo falso / plafón |
| `assets/muro-una-cara.jpg` | Muro a una cara |
| `assets/muro-dos-caras.jpg` | Muro a dos caras |
| `assets/nichos-tv.jpg` | Nichos / gabinetes TV |
| `assets/closet.jpg` | Clóset |
| `assets/visita-tecnica.jpg` | Visita técnica (**pendiente imagen definitiva**) |
| `assets/logo-mai.jpg` | Logo Mai, sin rediseñar |

**Imagen de visita técnica pendiente:** pendiente de que se mande una. La actual es
la hoja de ejemplo con plano recortada (sin la cotización vieja de
$3,225). Para reemplazarla: guarda la nueva como
`assets/visita-tecnica.jpg` (JPG, ~900 px de ancho) y vuelve a subir.

## Publicar

Solo archivos de la página; **no** subir `campana/`,
`cuestionario-precios/` ni `facebook/`. El helper
`~/workspace/custom-connectors/custom.github/bin/upload_mai_drywall.py`
sube todo lo que haya en la carpeta: aparta esas tres carpetas antes de
correrlo y restáuralas después (o sube archivo por archivo por la API).

Verificación: `node --check js/app.js && node --check js/catalogo.js`,
servir local, y revisar la página viva tras el build de Pages.
