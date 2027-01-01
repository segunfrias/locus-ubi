// Datos publicados en el Plan de Negocios (Tablas 31, 32 y 45). Precios de oferta al 27/11/2026.
const COMPARABLES = [
  ['c1', 'Ex Gob. Biella, entre Av. Los Molles y Los Canelos', 583, 105000, 'Adinco / Argenprop'],
  ['c2', 'Ex Gob. Biella', 511, 100000, 'Argenprop / Adinco'],
  ['c3', 'Calle Los Juncaros', 260, 70000, 'icasas / Argenprop'],
  ['c4', 'Calle Los Juncos al 1100', 429, 43000, 'Argenprop'],
  ['c5', 'Calle Las Tipas, 10 × 58 m', 580, 140000, 'Zonaprop'],
  ['c6', 'Tres Cerritos (calle no publicada)', 255, 75000, 'Zonaprop'],
  ['c7', 'Tres Cerritos, con vistas a la ciudad', 420, 68000, 'Trovit / Nuroa'],
  ['c8', 'Av. Los Molles 600', 420, 75000, 'MercadoLibre'],
  ['c9', 'Los Naranjos al 300', 260, 63000, 'MercadoLibre'],
  ['c10', 'Tres Cerritos (calle no publicada)', 360, 90000, 'MercadoLibre'],
  ['c11', 'Tres Cerritos, vistas abiertas', 814, 150000, 'icasas']
].map(([id, ubic, m2, precio, portal]) => ({ id, ubic, m2, precio, portal, barrio: 'Tres Cerritos', fecha: '2026-11-27' }));
const PILOTOS = [];
// Normativa. Salta: CPUA 2025 (Ord. 16.486), Anexo 4.1 (cuadro general), 4.2 (fichas) y 10.3 (delimitación por barrio).
// San Lorenzo: Código de Edificación (Ord. 2.034/20), arts. 95, 103, 104 y 106. La Ord. 2.522/25 lo modificó y falta revisarla.
const DISTRITOS = [
  ['RM1', 'salta', 'Residencial mixto 1', 4.9, .7, 21, 10, 400, 'Sin retiro', '1/3 de la altura', 'permitido', 'La zona residencial más consolidada, pensada para densificar.'],
  ['RM2', 'salta', 'Residencial mixto 2', 3.5, .7, 15, 10, 250, 'Sin retiro', '1/3 de la altura', 'permitido', 'Densidad media, mezcla vivienda con actividades económicas.'],
  ['RM3', 'salta', 'Residencial mixto 3', 2.4, .6, 12, 10, 250, '3 m', '4 m', 'permitido', 'Escala de barrio y altura reducida, con crecimiento progresivo.'],
  ['RM4', 'salta', 'Residencial mixto 4', 1.65, .55, 9, 10, 400, '3 m', '6 m', 'condicionado', 'Escala de barrio; crece según la infraestructura disponible.'],
  ['RM5', 'salta', 'Residencial mixto 5', 1.1, .55, 7.5, 14, 400, '3 m', '6 m', 'condicionado', 'Baja intensidad en ladera, para cuidar el paisaje. También admite lotes de 600 m² con 12 m de frente.'],
  ['CC1', 'salta', 'Corredor de centralidad 1', 6.3, .7, 27, 10, 300, 'Según el tramo', '1/3 de la altura', '', 'Corredor de alta renovación, con usos mixtos.'],
  ['CC2', 'salta', 'Corredor de centralidad 2', 1.4, .7, 7.5, 10, 300, 'Sin retiro', '1/3 de la altura', '', 'Corredor de pequeña escala, sensible al paisaje.'],
  ['CC3', 'salta', 'Corredor de centralidad 3', 5.4, .6, 27, 10, 400, 'Sin retiro', '1/3 de la altura', '', 'Sobre autopistas y grandes vías: logística e instituciones.'],
  ['CC4', 'salta', 'Corredor de centralidad 4', 3.6, .6, 18, 10, 400, 'Sin retiro', '1/3 de la altura', '', 'Une las centralidades grandes con los barrios.'],
  ['CC5', 'salta', 'Corredor de centralidad 5', 3, .6, 15, 10, 300, 'Sin retiro', '1/3 de la altura', '', 'Corredor barrial de servicios cotidianos.'],
  ['CC6', 'salta', 'Corredor de centralidad 6', 6.3, .7, 27, 10, 300, 'Sin retiro', '1/3 de la altura', 'permitido', 'Ribera de los ríos Arias y Arenales y segundo anillo vial.'],
  ['AC1', 'salta', 'Área Centro 1', 4.1, .7, 21, 10, 300, 'Sin retiro', '1/3 de la altura', '', 'Zona patrimonial: los indicadores finales los fija el PRAC.'],
  ['AC2', 'salta', 'Área Centro 2', 3, .7, 15, 10, 300, 'Sin retiro', '1/3 de la altura', '', 'Zona patrimonial residencial: los indicadores finales los fija el PRAC.'],
  ['AC3', 'salta', 'Área Centro 3', 2.4, .7, 12, 10, 300, 'Sin retiro', '1/3 de la altura', '', 'Núcleo patrimonial: los indicadores finales los fija el PRAC.'],
  ['AC4', 'salta', 'Área Centro 4', 1.4, .7, 7.5, 10, 300, '3 m', '3 m', '', 'Patrimonial de ladera: los indicadores finales los fija el PRAC.'],
  ['AP', 'sanlorenzo', 'Área patrimonial', 0, 0, 8, 25, 1250, '6 m', '6 m', '', 'Una sola unidad por lote.'],
  ['R1', 'sanlorenzo', 'Residencial 1', 0, 0, 8, 25, 800, '6 m', '6 m', '', 'Una vivienda cada 800 m². No admite barrios privados.'],
  ['R2', 'sanlorenzo', 'Residencial 2', 0, 0, 8, 25, 800, '6 m', '6 m', '', 'Una vivienda cada 800 m². Barrios privados desde 1 hectárea.'],
  ['R3', 'sanlorenzo', 'Residencial 3 · San Lorenzo Chico', 0, 0, 8, 20, 625, '6 m', '6 m', '', 'Una vivienda cada 625 m² en loteos abiertos. Barrios privados desde 1 hectárea.'],
  ['R4', 'sanlorenzo', 'Residencial 4', 0, 0, 8, 10, 300, '6 m', '6 m', '', 'Una vivienda cada 300 m².']
].map(([id, muni, n, fot, fos, alt, frente, sup, jardin, fondo, multi, desc]) => ({ id, muni, n, fot, fos, alt, frente, sup, jardin, fondo, multi, desc }));
// En San Lorenzo el FOS y el FOT dependen de la superficie del lote (art. 106)
const SL_FACTORES = [[800, .4, .7], [1250, .3, .6], [Infinity, .3, .5]];
// [zona, municipio, distrito probable, principal]. El distrito por barrio sale del Anexo 10.3; sobre avenidas puede ser un corredor CC.
const ZONAS = [['Tres Cerritos', 'salta', 'RM5', 1], ['El Huaico', 'salta', 'RM3', 1], ['San Lorenzo Chico', 'sanlorenzo', 'R3', 1], ['San Lorenzo', 'sanlorenzo', '', 1], ['Castellanos', 'verificar', '', 1], ['Grand Bourg', 'salta', 'RM4', 1],
  ...'Portezuelo Norte,Portezuelo Sur,Villa Las Rosas,El Jardín,La Almudena,Universidad Católica,Los Arquitectos'.split(',').map(z => [z, 'salta', 'RM5']),
  ...'Mirasoles,Ciudad del Milagro,Castañares,Parque Belgrano,Los Profesionales,Palermo,Palmeritas,San Silvestre,Costa Azul,Santa Lucía,Solís Pizarro,Autódromo,Las Colinas,Torino,Constitución,Floresta'.split(',').map(z => [z, 'salta', 'RM3']),
  ...'Pereyra Rosas,Lamadrid,Mosconi,Ceferino,Los Sauces,El Rosedal,La Loma,Villa Mónica,Villa Mitre,Villa Juanita,20 de Junio,San José,Villa Primavera'.split(',').map(z => [z, 'salta', 'RM2']),
  ...'Macrocentro Oeste,Hernando de Lerma,Vicente Solá,El Pilar,Barrio Belgrano,Ferroviario'.split(',').map(z => [z, 'salta', 'RM1']),
  ...'El Tipal,La Lucinda,Valle Escondido,El Aybal,Las Cañadas,El Pórtico,Los Lapachos,El Prado,La Verbena,La Finca,Ojimoro,La Pedrera'.split(',').map(z => [z, 'salta', 'DSA-R6']), ['San Luis', 'salta', ''], ['Vaqueros', 'otro', '']];
const CAS = 'https://www.colarqsalta.org.ar/normativas/edilicias/normativa-edilicia-';
const MUNICIPIOS = [['Salta Capital', 'salta-1'], ['San Lorenzo', 'san-lorenzo-2'], ['Vaqueros', 'vaqueros-4'], ['Cerrillos', 'cerrillos-8'], ['Campo Quijano', 'campo-quijano-3'], ['La Caldera', 'la-caldera-7'], ['General Güemes', 'general-guemes-6'], ['Cafayate', 'cafayate-9'], ['Metán', 'metan-10'], ['Orán', 'oran-5']];
const FUENTES = [
  ['Código de Planeamiento 2025', 'Municipalidad de Salta · Ord. 16.486', 'https://municipalidadsalta.gob.ar/wp-content/uploads/2026/01/1.CODIGO-PLANEAMIENTO%202025-VERSION-PARA-USO.pdf'],
  ['Código de Edificación 2025', 'Municipalidad de Salta · Ord. 16.487', 'https://municipalidadsalta.gob.ar/wp-content/uploads/2026/01/2.CODIGO-DE-EDIFICACION-2025-VERSIO%CC%81N-PARA-USO.pdf'],
  ['Mapa de zonificación', 'IDEMSA, Municipalidad de Salta', 'http://idemsa.municipalidadsalta.gob.ar/map_planificacion.html'],
  ['Código de San Lorenzo', 'Colegio de Arquitectos de Salta', 'https://www.colarqsalta.org.ar/public/descargas/normativas/edilicias/CODIGO-DE-EDIFICACION-DEFINITIVO-DE-SAN-LORENZO.pdf'],
  ['Costos de construcción CAS', 'Tablas mensuales, sistema húmedo y seco', 'https://www.colarqsalta.org.ar/ejercicio-profesional/costo-de-la-construccion-6'],
  ['Costos de construcción COPAIPA', 'Tablas mensuales por tipo de obra', 'https://copaipa.org.ar/costos-de-la-construccion/'],
  ['Riesgo sísmico en laderas', 'COPAIPA · los cerros del este de la ciudad', 'https://copaipa.org.ar/peligrosidad-sismica-de-los-cerros-y-laderas-de-nuestra-ciudad/'],
  ['Normas sismorresistentes', 'COPAIPA · Ley 5.556', 'https://copaipa.org.ar/ley-de-verificacion-de-normas-sismorresistentes-no-5-556/']];
const COPAIPA = [['Vivienda en 2 plantas', 1438723], ['Edificio', 1663602], ['Galpón de hormigón', 967622], ['Galpón metálico', 948614]];
const GLOSARIO = [['FOT', 'Factor de Ocupación total: cuántos m² se pueden construir por cada m² de terreno.'], ['FOS', 'Factor de Ocupación del Suelo: qué parte del terreno se puede ocupar en planta baja.'], ['CPUA', 'Código de Planeamiento Urbano Ambiental de Salta Capital: regula usos, alturas y ocupación.'], ['VAN', 'Valor Actual Neto: lo que gana el proyecto en valor de hoy, después de pagar todo y descontar la tasa exigida.'], ['TIR', 'Tasa Interna de Retorno: la rentabilidad anual del proyecto. Conviene si supera la tasa de descuento.'], ['Cobertura', 'Qué parte del análisis tiene datos. Con menos del 70% no se emite una categoría.'], ['Restricción excluyente', 'Uso prohibido, área no apta o parcela que no cumple: no se muestra puntaje.'], ['Certificado de Uso Conforme', 'Documento municipal que dice si un uso se admite en una parcela determinada.'], ['Comparables', 'Avisos de terrenos del mismo barrio y de tamaño similar (±40%).'], ['Método Residual', 'Valor del suelo calculado como lo que vale el producto terminado menos sus costos y la ganancia.'], ['PRAC', 'Plan Regulador del Área Centro: fija los indicadores de la zona patrimonial.']];
const PLANES = [
  ['OCULUS', 'Observar para descubrir', 5, '6', '7,26', 'Particulares y compradores', 'Evaluación preliminar: localización, catastro, entorno y servicios, alertas y próximos pasos.', 12],
  ['TERRA', 'Comprender para invertir', 15, '15', '18,15', 'Inversores', 'Todo OCULUS, más valor de mercado, comparables, VAN, TIR y sensibilidad.', 30],
  ['URBIS', 'Analizar para proyectar', 45, '37,50', '45,38', 'Arquitectos, ingenieros e inmobiliarias', 'Todo TERRA, más usos, FOS, FOT, alturas y retiros, trazabilidad e informes.', 75],
  ['LOCUS', 'Integrar para desarrollar', 100, '100', '121,00', 'Desarrolladoras y equipos', 'Todo URBIS, más evaluación en volumen, multiusuario y escenarios de desarrollo.', 200]
];
if (typeof module !== 'undefined') module.exports = { COMPARABLES, PILOTOS };
