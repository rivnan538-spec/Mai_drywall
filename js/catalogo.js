/* Mai Drywall — solo tablaroca. Precios "alrededor de", MXN, Puebla.
   Mano de obra (MO) y con material aprox. Fuentes en README.md.
   Muro MO $140/m² una y dos caras: decisión de Elioth. */
var WHATSAPP_MAI = "522212526337";

var SERVICIOS = [
  { id: "muro-una-cara", grupo: "Muros y divisiones", nombre: "Muro de tablaroca a una cara",
    precio: "alrededor de $140/m² mano de obra · alrededor de $325/m² con material",
    nota: "Bastidor y panel de un lado, junteo y lijado. Material aprox. $185/m².",
    sinonimos: "muro pared forro una cara drywall tabla roca",
    imagen: "assets/muro-una-cara.jpg" },
  { id: "muro-dos-caras", grupo: "Muros y divisiones", nombre: "Muro de tablaroca a dos caras",
    precio: "alrededor de $140/m² mano de obra · alrededor de $430/m² con material",
    nota: "Panel por ambos lados, junteo y lijado. Material aprox. $290/m².",
    sinonimos: "muro pared dos caras divisorio drywall tabla roca",
    imagen: "assets/muro-dos-caras.jpg" },
  { id: "division-habitacion", grupo: "Muros y divisiones", nombre: "División de habitación",
    precio: "alrededor de $140/m² mano de obra · alrededor de $430/m² con material",
    nota: "Igual que muro a dos caras. Puerta y vano se cotizan aparte.",
    sinonimos: "division dividir habitacion cuarto recamara separar espacio puerta",
    imagen: "assets/division-habitacion.jpg" },
  { id: "plafon-liso", grupo: "Plafones y cajillos", nombre: "Plafón liso de tablaroca",
    precio: "alrededor de $180–$220/m² mano de obra · alrededor de $340–$395/m² con material",
    nota: "Plafón corrido liso, junteo y lijado. Material aprox. $155–$174/m² según perímetro.",
    sinonimos: "plafon techo falso cielo raso corrido liso",
    imagen: "assets/plafon-liso.jpg" },
  { id: "cajillo-luz-indirecta", grupo: "Plafones y cajillos", nombre: "Cajillo para luz indirecta",
    precio: "alrededor de $160–$250/ml mano de obra (estimado nacional) · con material: estimado en cotización",
    nota: "Se cobra por metro lineal. El material depende del diseño y se estima en tu cotización, sin inventar un precio exacto aquí.",
    sinonimos: "cajillo luz indirecta led garganta iluminacion perimetral",
    imagen: "assets/cajillo-luz.jpg" },
  { id: "nicho-repisa", grupo: "Nichos, gabinetes y clósets", nombre: "Nicho o repisa de tablaroca",
    precio: "por cotizar según medidas y diseño",
    nota: "Ejemplo publicado nacional: nicho o mueble alrededor de $1,500–$4,000/pieza, sin desglose de material. Tu precio se confirma en cotización.",
    sinonimos: "nicho repisa estante librero tv empotrado",
    imagen: "assets/nicho-repisa.jpg" },
  { id: "gabinete-closet", grupo: "Nichos, gabinetes y clósets", nombre: "Gabinete o clóset de tablaroca",
    precio: "por cotizar según medidas, puertas y herrajes",
    nota: "Ejemplo publicado en otra ciudad: clóset 2 × 2 m alrededor de $8,240/pieza (Toluca). No es tarifa de Puebla; se cotiza tu pieza.",
    sinonimos: "gabinete closet mueble cocina entrepanos guardarropa",
    imagen: "assets/gabinete-closet.jpg" },
  { id: "entrada-arco", grupo: "Entradas, arcos y reparaciones", nombre: "Entrada o arco de habitación",
    precio: "por cotizar · referencia mano de obra alrededor de $250–$350/m² (estimado Guadalajara)",
    nota: "Sin tarifa publicada de Puebla por pieza. Con material, la referencia de Guadalajara es alrededor de $430–$570/m².",
    sinonimos: "entrada arco vano puerta abertura paso",
    imagen: "assets/entrada-arco.jpg" },
  { id: "muro-curvo", grupo: "Entradas, arcos y reparaciones", nombre: "Muro curvo de tablaroca",
    precio: "por cotizar · referencia mano de obra alrededor de $250–$350/m² (estimado Guadalajara)",
    nota: "Sin tarifa publicada de Puebla. El radio y el acabado definen el precio final.",
    sinonimos: "muro curvo curva ondulado redondo",
    imagen: "assets/muro-curvo.jpg" },
  { id: "lambrin", grupo: "Muros y divisiones", nombre: "Lambrín de tablaroca",
    precio: "alrededor de $140/m² mano de obra · alrededor de $325/m² con material",
    nota: "Forro a una cara sobre bastidor, igual que muro a una cara. No es lambrín decorativo de madera o PVC.",
    sinonimos: "lambrin forro revestimiento una cara pared",
    imagen: "assets/lambrin.jpg" },
  { id: "reparacion-huecos", grupo: "Entradas, arcos y reparaciones", nombre: "Reparación de huecos en tablaroca",
    precio: "por cotizar según tamaño · ejemplo nacional alrededor de $500–$1,500/pieza",
    nota: "Parche chico hasta 15 cm: ejemplo publicado alrededor de $300–$600/pieza. Manda foto y medida para cotizar el tuyo.",
    sinonimos: "reparacion hueco parche golpe grieta humedad roto",
    imagen: "assets/reparacion-huecos.jpg" }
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
