/* Mai Drywall — solo tablaroca, solamente en Puebla y alrededores cercanos.
   Soy Elioth: yo mido e instalo. Precios fijos por medida, MXN.
   Mano de obra (MO) y con material. Fuentes en README.md.
   Precios MO del catálogo WhatsApp Business de Elioth (29 dic 2026):
   muro una cara $100/m², dos caras/divisorio $120/m², techo falso/plafón
   $200/m², clóset y gabinetes/nichos TV $500/m² frontal. Sin material,
   pintura aparte, acabado tradicional de pasta de yeso. Con material se
   conserva el componente de material anterior (una cara ~$185, dos caras
   ~$290, plafón ~$160–$175 según perímetro/tipo).
   Las imágenes son fotos de referencia del tipo de trabajo (Pexels,
   ver assets/CREDITOS.md), no fotos de obras de Elioth todavía. */
var WHATSAPP_MAI = "522212526337";

var SERVICIOS = [
  { id: "muro-una-cara", grupo: "Muros y divisiones", nombre: "Muro de tablaroca a una cara",
    precio: "Precio fijo: $100/m² mano de obra · $285/m² con material",
    nota: "Forro de un solo lado sobre bastidor. El total se calcula por los m² de tu muro.",
    incluye: "Incluye: bastidor, placa de un lado, cinta, pasta y lijado, listo para pintar. Con material, también placa, perfiles, tornillos, cinta y pasta.",
    noIncluye: "No incluye: pintura, sellador, puerta/vano, contactos ni aislante.",
    sinonimos: "muro pared forro una cara drywall tabla roca",
    imagen: "assets/muro-una-cara.jpg",
    galeria: ["assets/galeria/muro-una-cara-2.jpg", "assets/galeria/muro-una-cara-3.jpg", "assets/galeria/muro-una-cara-4.jpg"] },
  { id: "muro-dos-caras", grupo: "Muros y divisiones", nombre: "Muro de tablaroca a dos caras",
    precio: "Precio fijo: $120/m² mano de obra · $410/m² con material",
    nota: "Placa por ambos lados. El total se calcula por los m² de tu muro.",
    incluye: "Incluye: bastidor, placa por los dos lados, cinta, pasta y lijado, listo para pintar. Con material, también placa, perfiles, tornillos, cinta y pasta.",
    noIncluye: "No incluye: pintura, sellador, puerta/vano, contactos ni aislante. Si vas a colgar TV o repisa, avísame antes de cerrar para dejar refuerzo.",
    sinonimos: "muro pared dos caras divisorio drywall tabla roca",
    imagen: "assets/muro-dos-caras.jpg",
    galeria: ["assets/galeria/muro-dos-caras-2.jpg", "assets/galeria/muro-dos-caras-3.jpg", "assets/galeria/muro-dos-caras-4.jpg"] },
  { id: "division-habitacion", grupo: "Muros y divisiones", nombre: "División de habitación",
    precio: "Precio fijo: $120/m² mano de obra · $410/m² con material",
    nota: "Igual que muro a dos caras, precio fijo por m².",
    incluye: "Incluye: bastidor, placa por los dos lados, cinta, pasta y lijado, listo para pintar. Con material, también placa, perfiles, tornillos, cinta y pasta.",
    noIncluye: "No incluye: pintura, sellador, contactos ni aislante. La puerta y el vano te los cotizo en persona, con visita.",
    sinonimos: "division dividir habitacion cuarto recamara separar espacio puerta",
    imagen: "assets/division-habitacion.jpg",
    galeria: ["assets/galeria/division-habitacion-2.jpg", "assets/galeria/division-habitacion-3.jpg", "assets/galeria/division-habitacion-4.jpg"] },
  { id: "lambrin", grupo: "Muros y divisiones", nombre: "Lambrín de tablaroca",
    precio: "Precio fijo: $100/m² mano de obra · $285/m² con material",
    nota: "Forro a una cara sobre bastidor, igual que muro a una cara. No es lambrín decorativo de madera o PVC.",
    incluye: "Incluye: bastidor, placa de un lado, cinta, pasta y lijado, listo para pintar. Con material, también placa, perfiles, tornillos, cinta y pasta.",
    noIncluye: "No incluye: pintura, sellador, contactos ni acabado decorativo de madera o PVC.",
    sinonimos: "lambrin forro revestimiento una cara pared",
    imagen: "assets/lambrin.jpg",
    galeria: ["assets/galeria/lambrin-2.jpg", "assets/galeria/lambrin-3.jpg", "assets/galeria/lambrin-4.jpg"] },
  { id: "plafon-liso", grupo: "Plafones y cajillos", nombre: "Techo falso / plafón liso de tablaroca",
    precio: "Precio fijo: $200/m² mano de obra · $360–$375/m² con material según perímetro y tipo",
    nota: "Techo falso corrido liso, con o sin iluminación en el diseño. La mano de obra es fija; con material el punto exacto del rango te lo confirmo por escrito en WhatsApp antes de empezar.",
    incluye: "Incluye: estructura, placa, cinta, pasta y lijado, listo para pintar. Con material, también placa, perfiles, tornillos, cinta y pasta.",
    noIncluye: "No incluye: pintura, sellador, luminarias, focos ni trabajo eléctrico; la iluminación se cotiza según diseño.",
    sinonimos: "plafon techo falso cielo raso corrido liso",
    imagen: "assets/plafon-liso.jpg",
    galeria: ["assets/galeria/plafon-liso-2.jpg", "assets/galeria/plafon-liso-3.jpg", "assets/galeria/plafon-liso-4.jpg"] },
  { id: "cajillo-luz-indirecta", grupo: "Plafones y cajillos", nombre: "Cajillo para luz indirecta",
    precio: "Precio fijo por tipo: $160–$250/ml mano de obra · con material: te lo cotizo por escrito",
    nota: "Se cobra por metro lineal. El rango depende del diseño; el material te lo cotizo por escrito según tu diseño.",
    incluye: "Incluye: estructura del cajillo, placa, cinta, pasta y lijado, listo para pintar.",
    noIncluye: "No incluye: tira LED, luminarias, pintura ni trabajo eléctrico.",
    sinonimos: "cajillo luz indirecta led garganta iluminacion perimetral",
    imagen: "assets/cajillo-luz.jpg",
    galeria: ["assets/galeria/cajillo-luz-indirecta-2.jpg", "assets/galeria/cajillo-luz-indirecta-3.jpg", "assets/galeria/cajillo-luz-indirecta-4.jpg"] },
  { id: "nicho-repisa", grupo: "Nichos, gabinetes y clósets", nombre: "Gabinete / nichos para TV de tablaroca",
    precio: "Precio fijo: $500/m² de frente mano de obra · material según cotización con visita",
    nota: "Mano de obra por m² de frente, con o sin iluminación en el diseño, acabado tradicional de pasta de yeso. El material te lo cotizo por escrito; agenda la visita técnica de $100 para medidas exactas.",
    incluye: "Incluye mano de obra: bastidor, placa, cinta, pasta y lijado, listo para pintar. En la visita: medición, hoja de materiales y cantidades, cotización de costo y tiempo de entrega.",
    noIncluye: "No incluye: material, pintura, luminarias/LED ni trabajo eléctrico; eso queda en la cotización por escrito.",
    sinonimos: "nicho repisa estante librero tv empotrado",
    imagen: "assets/nicho-repisa.jpg",
    galeria: ["assets/galeria/nicho-repisa-2.jpg", "assets/galeria/nicho-repisa-3.jpg", "assets/galeria/nicho-repisa-4.jpg"] },
  { id: "gabinete-closet", grupo: "Nichos, gabinetes y clósets", nombre: "Clóset de tablaroca",
    precio: "Precio fijo: $500/m² frontal mano de obra · material según cotización con visita",
    nota: "Mano de obra por m² frontal, con o sin iluminación en el diseño, acabado tradicional de pasta de yeso. El material te lo cotizo por escrito; agenda la visita técnica de $100 para medidas exactas.",
    incluye: "Incluye mano de obra: bastidor, placa, entrepaños, cinta, pasta y lijado, listo para pintar. En la visita: medición, hoja de materiales y cantidades, cotización de costo y tiempo de entrega.",
    noIncluye: "No incluye: material, pintura, puertas, herrajes, luminarias/LED ni trabajo eléctrico; eso queda en la cotización por escrito.",
    sinonimos: "gabinete closet mueble cocina entrepanos guardarropa",
    imagen: "assets/gabinete-closet.jpg",
    galeria: ["assets/galeria/gabinete-closet-2.jpg", "assets/galeria/gabinete-closet-3.jpg", "assets/galeria/gabinete-closet-4.jpg"] },
  { id: "entrada-arco", grupo: "Entradas, arcos y reparaciones", nombre: "Entrada o arco de habitación",
    precio: "Cotización personal con visita",
    nota: "Entradas y arcos te los cotizo en persona según vano, forma y acabado. Agenda la visita técnica de $100.",
    incluye: "En la visita incluye: medición, hoja de materiales y cantidades, cotización de costo y tiempo de entrega.",
    noIncluye: "No incluye en esta página un precio cerrado: el costo del trabajo se define en la visita, por escrito.",
    sinonimos: "entrada arco vano puerta abertura paso",
    imagen: "assets/entrada-arco.jpg",
    galeria: ["assets/galeria/entrada-arco-2.jpg", "assets/galeria/entrada-arco-3.jpg", "assets/galeria/entrada-arco-4.jpg"] },
  { id: "muro-curvo", grupo: "Entradas, arcos y reparaciones", nombre: "Muro curvo de tablaroca",
    precio: "Precio fijo por tipo: $250–$350/m² mano de obra · con material: te lo cotizo por escrito",
    nota: "El rango depende del radio y el acabado; el punto exacto te lo confirmo por escrito en WhatsApp antes de empezar.",
    incluye: "Incluye: bastidor curvo, placa, cinta, pasta y lijado, listo para pintar.",
    noIncluye: "No incluye: pintura, sellador, puerta/vano, contactos ni aislante. El material te lo cotizo por escrito según el radio.",
    sinonimos: "muro curvo curva ondulado redondo",
    imagen: "assets/muro-curvo.jpg",
    galeria: ["assets/galeria/muro-curvo-2.jpg", "assets/galeria/muro-curvo-3.jpg", "assets/galeria/muro-curvo-4.jpg"] },
  { id: "reparacion-huecos", grupo: "Entradas, arcos y reparaciones", nombre: "Reparación de huecos en tablaroca",
    precio: "Cotización personal con visita",
    nota: "Las reparaciones complejas te las cotizo en persona. Mándame foto y medida, o agenda la visita técnica de $100.",
    incluye: "En la visita incluye: revisión del daño, hoja de materiales y cantidades, cotización de costo y tiempo de entrega.",
    noIncluye: "No incluye en esta página un precio cerrado: el costo se define según el tamaño y el daño, por escrito.",
    sinonimos: "reparacion hueco parche golpe grieta humedad roto",
    imagen: "assets/reparacion-huecos.jpg",
    galeria: ["assets/galeria/reparacion-huecos-2.jpg", "assets/galeria/reparacion-huecos-3.jpg", "assets/galeria/reparacion-huecos-4.jpg"] },
  { id: "visita-tecnica", grupo: "Visita técnica", nombre: "Visita técnica — $100",
    precio: "Precio fijo: $100 por visita",
    nota: "Voy a tu casa en Puebla, mido tu espacio y te entrego todo por escrito.",
    incluye: "Incluye: hoja con materiales y cantidades necesarias, cotización de costo del trabajo y tiempo de entrega.",
    noIncluye: "No incluye el costo del trabajo ni el material: eso queda en la cotización que te entrego en la visita.",
    sinonimos: "visita tecnica cotizacion medicion materiales cantidades tiempo entrega",
    imagen: "assets/hero-tablaroca.jpg",
    galeria: ["assets/galeria/visita-tecnica-2.jpg", "assets/galeria/visita-tecnica-3.jpg", "assets/galeria/visita-tecnica-4.jpg"] }
];

/* Calculadora: mano de obra y con material, por m².
   Muro y plafón: mano de obra fija. Plafón con material: rango según perímetro y tipo. */
var CALCULADORA = {
  "una-cara":  { etiqueta: "Muro a una cara",  servicioId: "muro-una-cara",  moMin: 100, moMax: 100, matMin: 285, matMax: 285, medida2: "Alto (m)", esRango: false },
  "dos-caras": { etiqueta: "Muro a dos caras", servicioId: "muro-dos-caras", moMin: 120, moMax: 120, matMin: 410, matMax: 410, medida2: "Alto (m)", esRango: false },
  "plafon":    { etiqueta: "Techo falso / plafón liso", servicioId: "plafon-liso", moMin: 200, moMax: 200, matMin: 360, matMax: 375, medida2: "Ancho (m)", esRango: true }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { WHATSAPP_MAI: WHATSAPP_MAI, SERVICIOS: SERVICIOS, CALCULADORA: CALCULADORA };
}
