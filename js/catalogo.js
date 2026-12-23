/* Mai Drywall — solo tablaroca. Precios fijos por medida, MXN, Puebla.
   Mano de obra (MO) y con material. Fuentes en README.md.
   Muro MO $140/m² una y dos caras: decisión de Elioth. */
var WHATSAPP_MAI = "522212526337";

var SERVICIOS = [
  { id: "muro-una-cara", grupo: "Muros y divisiones", nombre: "Muro de tablaroca a una cara",
    precio: "Precio fijo: $140/m² mano de obra · $325/m² con material",
    nota: "Bastidor y panel de un lado, junteo y lijado. El total se calcula por los m² de tu muro.",
    sinonimos: "muro pared forro una cara drywall tabla roca",
    imagen: "assets/muro-una-cara.jpg" },
  { id: "muro-dos-caras", grupo: "Muros y divisiones", nombre: "Muro de tablaroca a dos caras",
    precio: "Precio fijo: $140/m² mano de obra · $430/m² con material",
    nota: "Panel por ambos lados, junteo y lijado. El total se calcula por los m² de tu muro.",
    sinonimos: "muro pared dos caras divisorio drywall tabla roca",
    imagen: "assets/muro-dos-caras.jpg" },
  { id: "division-habitacion", grupo: "Muros y divisiones", nombre: "División de habitación",
    precio: "Precio fijo: $140/m² mano de obra · $430/m² con material",
    nota: "Igual que muro a dos caras, precio fijo por m². Puerta y vano: cotización personal con visita.",
    sinonimos: "division dividir habitacion cuarto recamara separar espacio puerta",
    imagen: "assets/division-habitacion.jpg" },
  { id: "plafon-liso", grupo: "Plafones y cajillos", nombre: "Plafón liso de tablaroca",
    precio: "Precio fijo por tipo: $180–$220/m² mano de obra · $340–$395/m² con material",
    nota: "Plafón corrido liso, junteo y lijado. El rango depende del tipo y perímetro; el total se calcula por m².",
    sinonimos: "plafon techo falso cielo raso corrido liso",
    imagen: "assets/plafon-liso.jpg" },
  { id: "cajillo-luz-indirecta", grupo: "Plafones y cajillos", nombre: "Cajillo para luz indirecta",
    precio: "Precio fijo por tipo: $160–$250/ml mano de obra · con material: se define en cotización",
    nota: "Se cobra por metro lineal. El material depende del diseño y se define en tu cotización.",
    sinonimos: "cajillo luz indirecta led garganta iluminacion perimetral",
    imagen: "assets/cajillo-luz.jpg" },
  { id: "nicho-repisa", grupo: "Nichos, gabinetes y clósets", nombre: "Nicho o repisa de tablaroca",
    precio: "Cotización personal con visita",
    nota: "Cada nicho o repisa se cotiza en persona según medidas y diseño. Agenda la visita técnica de $100.",
    sinonimos: "nicho repisa estante librero tv empotrado",
    imagen: "assets/nicho-repisa.jpg" },
  { id: "gabinete-closet", grupo: "Nichos, gabinetes y clósets", nombre: "Gabinete o clóset de tablaroca",
    precio: "Cotización personal con visita",
    nota: "Gabinetes, muebles y clósets se cotizan en persona según medidas, puertas y herrajes. Agenda la visita técnica de $100.",
    sinonimos: "gabinete closet mueble cocina entrepanos guardarropa",
    imagen: "assets/gabinete-closet.jpg" },
  { id: "entrada-arco", grupo: "Entradas, arcos y reparaciones", nombre: "Entrada o arco de habitación",
    precio: "Cotización personal con visita",
    nota: "Entradas y arcos se cotizan en persona según vano, forma y acabado. Agenda la visita técnica de $100.",
    sinonimos: "entrada arco vano puerta abertura paso",
    imagen: "assets/entrada-arco.jpg" },
  { id: "muro-curvo", grupo: "Entradas, arcos y reparaciones", nombre: "Muro curvo de tablaroca",
    precio: "Precio fijo por tipo: $250–$350/m² mano de obra · con material: se define en cotización",
    nota: "El rango depende del radio y el acabado.",
    sinonimos: "muro curvo curva ondulado redondo",
    imagen: "assets/muro-curvo.jpg" },
  { id: "lambrin", grupo: "Muros y divisiones", nombre: "Lambrín de tablaroca",
    precio: "Precio fijo: $140/m² mano de obra · $325/m² con material",
    nota: "Forro a una cara sobre bastidor, igual que muro a una cara. No es lambrín decorativo de madera o PVC.",
    sinonimos: "lambrin forro revestimiento una cara pared",
    imagen: "assets/lambrin.jpg" },
  { id: "reparacion-huecos", grupo: "Entradas, arcos y reparaciones", nombre: "Reparación de huecos en tablaroca",
    precio: "Cotización personal con visita",
    nota: "Reparaciones complejas se cotizan en persona. Manda foto y medida, o agenda la visita técnica de $100.",
    sinonimos: "reparacion hueco parche golpe grieta humedad roto",
    imagen: "assets/reparacion-huecos.jpg" },
  { id: "visita-tecnica", grupo: "Visita técnica", nombre: "Visita técnica — $100",
    precio: "Precio fijo: $100 por visita",
    nota: "Incluye hoja con materiales y cantidades necesarias, cotización de costo del trabajo y tiempo de entrega.",
    sinonimos: "visita tecnica cotizacion medicion materiales cantidades tiempo entrega",
    imagen: "assets/hero-tablaroca.jpg" }
];

/* Calculadora: mano de obra y con material, por m² */
var CALCULADORA = {
  "una-cara":  { etiqueta: "Muro a una cara",  moMin: 140, moMax: 140, matMin: 325, matMax: 325, medida2: "Alto (m)" },
  "dos-caras": { etiqueta: "Muro a dos caras", moMin: 140, moMax: 140, matMin: 430, matMax: 430, medida2: "Alto (m)" },
  "plafon":    { etiqueta: "Plafón liso",      moMin: 180, moMax: 220, matMin: 340, matMax: 395, medida2: "Ancho (m)" }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { WHATSAPP_MAI: WHATSAPP_MAI, SERVICIOS: SERVICIOS, CALCULADORA: CALCULADORA };
}
