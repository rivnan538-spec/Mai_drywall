/* Mai — Tablaroca en Puebla. Precios fijos por m², MXN (29 dic 2026).
   Mano de obra, acabado tradicional de pasta de yeso, pintura aparte.
   Imágenes enviadas por el dueño del catálogo WhatsApp, como referencia. */
var WHATSAPP_MAI = "522212526337";

var SERVICIO_VISITA = {
  id: "visita-tecnica", nombre: "Visita técnica",
  precio: "General $150 · muros $100 · techos/plafones $120 · nichos/clósets/gabinetes $150 · se toma a cuenta si se realiza el trabajo",
  visitaPrecio: 150
};

var SERVICIOS = [
  { id: "muro-una-cara", nombre: "Muro a una cara",
    visitaPrecio: 100,
    precio: "$100/m² mano de obra · $285/m² con material",
    nota: "Muro a una cara de tablaroca con acabado tradicional de pasta de yeso, con o sin aislamiento.",
    imagen: "assets/muro-una-cara.jpg" },
  { id: "muro-dos-caras", nombre: "Muro a dos caras",
    visitaPrecio: 100,
    precio: "$120/m² mano de obra · $410/m² con material",
    nota: "Muro divisorio a dos caras con acabado tradicional de pasta de yeso, con o sin aislamiento.",
    imagen: "assets/muro-dos-caras.jpg" },
  { id: "plafon-liso", nombre: "Techo falso / plafón",
    visitaPrecio: 120,
    precio: "$200/m² mano de obra · $360–$375/m² con material",
    nota: "Techo falso de tablaroca con o sin luminaria, acabado tradicional de pasta de yeso.",
    imagen: "assets/techo-falso.jpg" },
  { id: "nicho-repisa", nombre: "Nichos / gabinetes para TV",
    visitaPrecio: 150,
    precio: "$500/m² de frente mano de obra · material según cotización",
    nota: "Mueble de nichos o gabinete para TV, con o sin iluminación, acabado tradicional de pasta de yeso.",
    imagen: "assets/nichos-tv.jpg" },
  { id: "gabinete-closet", nombre: "Clóset de tablaroca",
    visitaPrecio: 150,
    precio: "$500/m² frontal mano de obra · material según cotización",
    nota: "Clóset con entrepaños, con o sin iluminación, acabado tradicional de pasta de yeso.",
    imagen: "assets/closet.jpg" }
];

var CALCULADORA = {
  "una-cara":  { etiqueta: "Muro a una cara",  servicioId: "muro-una-cara",  visitaPrecio: 100,  moMin: 100, moMax: 100, matMin: 285, matMax: 285, medida2: "Alto (m)", esRango: false },
  "dos-caras": { etiqueta: "Muro a dos caras", servicioId: "muro-dos-caras", visitaPrecio: 100, moMin: 120, moMax: 120, matMin: 410, matMax: 410, medida2: "Alto (m)", esRango: false },
  "plafon":    { etiqueta: "Techo falso / plafón", servicioId: "plafon-liso", visitaPrecio: 120, moMin: 200, moMax: 200, matMin: 360, matMax: 375, medida2: "Ancho (m)", esRango: true }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { WHATSAPP_MAI: WHATSAPP_MAI, SERVICIOS: SERVICIOS,
                     SERVICIO_VISITA: SERVICIO_VISITA, CALCULADORA: CALCULADORA };
}
