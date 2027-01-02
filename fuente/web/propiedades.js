// Muestra de avisos en venta leídos en los listados públicos de cada portal. Los datos son de la inmobiliaria que publica; null = el aviso no lo informa.
// [tipo, barrio, dirección, USD, expensas ARS, m² cubiertos, m² terreno, dormitorios, baños, cocheras, estado, inmobiliaria, link, detalle]
const PROPIEDADES = (() => {
  const A = 'https://www.argenprop.com/casa-en-venta-en-', D = 'https://www.argenprop.com/departamento-en-venta-en-', B = 'https://www.buscainmueble.com/casa-en-venta-en-san-lorenzo-chico-', E = 'https://www.buscainmueble.com/departamento-en-venta-en-', P = 'https://www.platinumbienesraices.com.ar/propiedad/', tc = 'barrio-tres-cerritos-', T = 'Tres Cerritos', L = 'San Lorenzo Chico', C = 'Centro', G = 'Grand Bourg', X = 'A estrenar', n = null;
  const f = (fecha, filas) => filas.map(x => [...x, fecha]);
  return [
    ...f('2026-12-31', [
      ['Casa', C, 'Pasaje Mollinedo', 168000, n, n, n, 5, 2, n, n, 'Claudia R. Yazlle Bienes Raíces', A + 'zona-centro-6-ambientes--20845576', 'Más un departamento de 2 dormitorios'],
      ['Casa', C, 'Av. Entre Ríos y Deán Funes', 330000, n, 351, n, 10, 6, n, n, 'Claudia R. Yazlle Bienes Raíces', A + 'zona-centro-11-ambientes--20926194', 'Dos plantas, la alta sin terminar'],
      ['Casa', C, 'Pueyrredón 1300', 180000, n, n, n, 2, 1, n, n, 'Claudia R. Yazlle Bienes Raíces', A + 'zona-centro-3-ambientes--20995647', 'Se ofrece para constructores o desarrollo comercial'],
      ['Casa', C, 'Alto La Loma', 245000, n, n, n, 5, 3, 1, n, 'Claudia R. Yazlle Bienes Raíces', A + 'zona-centro-6-ambientes--21028330', 'Dos plantas'],
      ['Casa', C, 'Alto La Loma', 250000, n, n, n, 5, 3, 1, n, 'Claudia R. Yazlle Bienes Raíces', A + 'zona-centro-6-ambientes--21013755', 'Dos plantas, con hogar a leña'],
      ['Casa', G, '', 240000, n, n, n, 3, 3, 2, n, 'Claudia R. Yazlle Bienes Raíces', A + 'barrio-grand-bourg-4-ambientes--21013733', 'Dos plantas, cochera cubierta'],
      ['Casa', G, '', 170000, n, 170, n, 3, 3, 2, '8 años', 'Claudia R. Yazlle Bienes Raíces', A + 'barrio-grand-bourg-4-ambientes--21013741', 'Dos plantas, calefacción central']
    ]),
    ...f('2026-12-28', [
      ['Casa', T, 'Los Tilos 100', 130000, n, 145, 250, 3, 2, 2, n, 'Casa Barón Propiedades', A + tc + '4-ambientes--20609117', 'Con quincho'],
      ['Casa', T, 'Crisantemos 100', 179000, n, 300, n, 6, 3, 2, '40 años', 'Platinum Bienes Raíces', A + 'salta-7-ambientes--20941899', 'Dos plantas, segunda rotonda'],
      ['Casa', T, 'Av. Bicentenario de la Batalla de Salta 1400', 360000, n, 280, n, 3, 2, 4, n, 'Casa Barón Propiedades', A + tc + '5-ambientes--20835133', 'Sobre avenida'],
      ['Casa', T, 'Las Quinas 200', 135000, n, 159, n, 3, 2, 1, n, 'Casa Barón Propiedades', A + tc + '5-ambientes--19140513', 'En planta baja'],
      ['Casa', T, 'Las Higueras 300', 340000, n, 350, n, 5, 4, n, '30 años', 'Cayetano Fernández Soluciones Inmobiliarias', A + tc + '6-ambientes--20692564', ''],
      ['Casa', T, 'Las Rosas 200', 145000, n, 120, 330, 3, 2, n, '25 años', 'Casiana Severio Adm. de Propiedades', A + tc + '4-ambientes--20208955', 'Apta crédito. La descripción dice USD 165.000: confirmar'],
      ['Casa', T, 'Los Paraísos', 420000, n, n, n, 4, 4, 4, n, 'Claudia R. Yazlle Bienes Raíces', A + tc + '5-ambientes--18054654', ''],
      ['Casa', T, 'Los Ciruelos 100', 260000, n, 264, n, 4, 2, 1, n, 'Miralpeixg', A + tc + '4-ambientes--20907706', ''],
      ['Casa', T, 'Los Parrales 500', 250000, n, 225, n, 3, 3, 2, n, 'Gottling Consultora Inmobiliaria', A + tc + '4-ambientes--19724849', ''],
      ['Casa', T, 'Las Acacias 400', 150000, n, 200, n, 3, 2, n, '50 años', 'Gottling Consultora Inmobiliaria', A + tc + '4-ambientes--19724997', ''],
      ['Casa', T, 'Pasaje Villagrán', 145000, n, 180, 231, 3, 1, 2, '20 años', 'FV Emprendimientos Inmobiliarios', A + tc + '4-ambientes--20262995', 'Patio con asador'],
      ['Casa', T, 'Los Jazmines 600', 310000, n, 270, 300, 3, 4, 1, '25 años', 'FV Emprendimientos Inmobiliarios', A + tc + '4-ambientes--19732619', 'Pileta y quincho'],
      ['Casa', T, 'Los Mandarinos 100', 230000, n, 240, 300, 3, 2, 1, '25 años', 'FV Emprendimientos Inmobiliarios', A + tc + '4-ambientes--19732459', 'Garage, jardín y pileta'],
      ['Casa', T, 'Los Mandarinos 491', 155000, n, 89, 150, 2, 2, 1, n, 'Inmobiliaria Escudero', A + tc + '3-ambientes--20894741', ''],
      ['Casa', T, 'Los Mandarinos 165', 195000, n, n, n, 2, 1, n, n, 'Inmobiliaria Escudero', A + tc + '4-ambientes--20911732', 'Dúplex'],
      ['Casa', T, 'Los Durazneros 200', 190000, n, 200, n, 4, 3, 1, '20 años', 'Grupo Guitelman', A + 'salta-5-ambientes--20719197', 'Apta crédito'],
      ['Casa', T, 'Los Carolinos', 224000, n, 147.5, 150, 3, 2, 1, n, 'Grupo Guitelman', A + 'salta-5-ambientes--20507258', 'Dúplex'],
      ['Casa', T, 'Las Encinas', 149000, n, 110, n, 4, 2, 1, n, 'Grupo Guitelman', A + 'salta-7-ambientes--20648905', 'Pileta. Apta crédito'],
      ['Casa', T, '', 300000, n, 270, n, 3, 3, 1, '15 años', 'Grupo Guitelman', A + 'salta-8-ambientes--20782922', 'Pileta y asador. Apta crédito']]),
    ...f('2026-12-26', [
      ['Casa', L, 'Barrio Praderas', 500000, n, 259.5, 1304.6, 3, 3, 2, X, 'Logros Servicios Inmobiliarios', B + '5-ambientes--20098780', 'Barrio privado'],
      ['Casa', L, 'Barrio La Trinidad, Av. Finca Yerba Buena', 540000, n, 300, 1098, 4, 3, n, '4 años', 'Netco Real Estate', B + '6-ambientes--19353762', ''],
      ['Casa', L, 'Club de Campo Chacras de Santa María', 700000, n, 427, 3923, 4, 4, 2, '7 años', 'FV Emprendimientos Inmobiliarios', B + '5-ambientes--20179047', 'Pileta y quincho'],
      ['Casa', L, 'Club de Campo Chacras de Santa María', 750000, n, 420, 3990, 4, 5, 2, '6 años', 'FV Emprendimientos Inmobiliarios', B + '5-ambientes--20179129', 'Pileta y quincho'],
      ['Casa', L, 'Club de Campo Chacras de Santa María', 730000, n, 444, 3923.8, 4, 4, 2, '9 años', 'Netco Real Estate', B + '6-ambientes--19475325', ''],
      ['Casa', L, 'Barrio La Aguada', 475000, n, 368, n, 4, 3, 2, n, 'Inmobiliaria Escudero', B + '7-ambientes--17342039', 'Vistas panorámicas'],
      ['Casa', L, 'La Aguada, Av. Yerba Buena', 475000, 350000, 330, 2300, 4, 4, n, '12 años', 'Inmobiliaria Escudero', B + '5-ambientes--19840353', ''],
      ['Casa', L, 'La Cercanía Housing', 300000, n, 153, n, 2, 2, 1, X, 'Netco Real Estate', B + '3-ambientes--19673023', 'Última unidad'],
      ['Casa', L, 'Barrio La Aguada', 340000, n, 279, 2212, 4, 3, 1, n, 'Grupo Guitelman', B + '6-ambientes--20721929', ''],
      ['Casa', L, 'La Reserva', 360000, n, 246, 1367, 3, 3, 2, X, 'Grupo Guitelman', B + '5-ambientes--20474960', ''],
      ['Casa', L, 'La Trinidad', 230000, n, 100, 853, 2, 2, 2, n, 'Grupo Guitelman', B + '5-ambientes--20471287', ''],
      ['Casa', L, 'Finca La Montaña', 680000, 420000, 301, 2250, 4, 4, 2, '4 años', 'Grupo Guitelman', B + '10-ambientes--19547992', ''],
      ['Casa', L, 'La Aguada', 550000, n, 384, 3307, 3, 2, 2, '7 años', 'Grupo Guitelman', B + '5-ambientes--19549778', ''],
      ['Casa', L, 'Casas del Bosque, ingreso a La Trinidad', 270000, n, 137, 300, 2, 3, 2, X, 'Concreta Bienes Raíces', B + '3-ambientes--21111165', ''],
      ['Casa', L, 'Casas del Bosque, ingreso a La Trinidad', 330000, n, 165, 400, 3, 3, 2, X, 'Concreta Bienes Raíces', B + '4-ambientes--21111167', ''],
      ['Casa', L, 'La Cercanía', 350000, n, 190, n, 3, 2, n, X, 'Casiana Severio Adm. de Propiedades', B + '4-ambientes--12895344', '']]),
    ...f('2026-12-31', [
      ['Casa', L, '', 370000, 200000, 145, n, 3, 3, 2, X, 'Platinum Bienes Raíces', P + '243816_casa-en-venta-en-san-lorenzo-chico/', 'Dos plantas. Acepta permuta'],
      ['Casa', C, 'Lavalle 113', 60000, n, 75, n, 2, 1, n, n, 'Platinum Bienes Raíces', P + '245202_casa-ph-en-venta-microcentro-de-salta/', 'PH'],
      ['Casa', 'Portal de Güemes', '', 65000, n, 60, n, 2, 2, 1, n, 'Platinum Bienes Raíces', P + '244539_casa-en-venta-c-cochera-barrio-portal-de-guemes/', ''],
      ['Departamento', C, 'Av. San Martín 2100', 60000, n, 54.9, n, 3, 1, 1, n, 'Platinum Bienes Raíces', P + '246269_venta-departamento-3-dormitorios-cochera-macrocentro-salta-apto-credito/', 'Apto crédito'],
      ['Departamento', C, 'Deán Funes 1000, piso 7', 94000, 85000, 45, n, 1, 1, n, '2 años', 'Cayetano Fernández Soluciones Inmobiliarias', E + 'zona-centro-2-ambientes--20840142', 'Con amenities'],
      ['Departamento', C, 'General Güemes 1700, piso 5', 220000, 380000, 126, n, 3, 3, 1, '16 años', 'Cayetano Fernández Soluciones Inmobiliarias', E + 'zona-centro-4-ambientes--21099605', 'Jardines de Belgrano'],
      ['Departamento', C, '20 de Febrero 1400, piso 5', 69000, 80000, 55, n, 1, 1, n, '2 años', 'Cayetano Fernández Soluciones Inmobiliarias', E + 'zona-centro-2-ambientes--21150428', 'Con amenities'],
      ['Departamento', C, 'Alsina 300, piso 4', 165000, 220000, 70, n, 2, 2, 1, '7 años', 'Cayetano Fernández Soluciones Inmobiliarias', E + 'zona-centro-3-ambientes--19565203', ''],
      ['Departamento', C, 'Balcarce 600, piso 3', 260000, 250000, 140, n, 2, 2, 1, '16 años', 'Cayetano Fernández Soluciones Inmobiliarias', E + 'zona-centro-3-ambientes--20997268', '207 m² totales'],
      ['Departamento', C, '20 de Febrero y Santiago del Estero', 215000, n, n, n, 3, 3, 1, n, 'Claudia R. Yazlle Bienes Raíces', E + 'zona-centro-4-ambientes--20854620', ''],
      ['Departamento', C, 'Alsina 700', 75000, 70000, n, n, 1, 1, n, '19 años', 'FullProp Negocios Inmobiliarios', E + 'zona-centro-2-ambientes--21021904', ''],
      ['Departamento', C, 'Caseros 1400', 70150, n, 32.65, n, 1, 1, 0, X, 'Logros Servicios Inmobiliarios', E + 'salta-2-ambientes--19847895', 'Cochera aparte'],
      ['Departamento', C, 'Pasaje Zorrilla 100', 75000, 125000, 28, n, 1, 1, 0, '3 años', 'Logros Servicios Inmobiliarios', E + 'salta-1-ambiente--20708327', 'Monoambiente'],
      ['Departamento', C, 'Catamarca 400', 98000, n, 134, n, 3, 2, n, '40 años', 'Vértices Propiedades', E + 'salta-5-ambientes--20849493', 'Con baulera'],
      ['Departamento', C, 'Belgrano 100', 115000, n, 55.6, n, 1, 1, n, X, 'Logros Servicios Inmobiliarios', E + 'salta-2-ambientes--20329794', 'Belgrano Terrace'],
      ['Departamento', C, 'Ameghino 275', 80000, n, 32.5, n, 1, 1, n, 'En construcción, entrega dic. 2027', 'Logros Servicios Inmobiliarios', E + 'salta-2-ambientes--20757373', 'IES Infinity'],
      ['Departamento', C, 'Alvarado 900', 100000, n, 59, n, 1, 1, n, X, 'Logros Servicios Inmobiliarios', E + 'salta-2-ambientes--19953881', ''],
      ['Departamento', C, 'Caseros 1477', 78000, n, n, n, 1, 1, 0, X, 'Netco Real Estate', E + 'zona-centro-2-ambientes--19435801', 'Torre Madinah. Cochera aparte'],
      ['Departamento', C, '20 de Febrero 747', 106400, n, 45, n, 1, 1, n, 'En construcción, entrega abr. 2030', 'Netco Real Estate', E + 'salta-2-ambientes--19677130', 'Torre Veinte'],
      ['Departamento', C, 'Caseros 1400', 77800, n, 36, n, 1, 1, n, 'En construcción', 'Tres Llaves', E + 'zona-centro-2-ambientes--19602369', 'Real Caseros']]),
    ...f('2026-12-03', [
      ['Casa', 'El Tipal', 'Av. Perón', 450000, 250000, 418, n, 5, 5, 2, '26 años', 'Logros Servicios Inmobiliarios', A + 'el-tipal-8-ambientes--19391991', 'Club de campo'],
      ['Casa', 'El Tipal', '', 450000, 300000, 350, n, 4, 4, 2, '4 años', 'Logros Servicios Inmobiliarios', A + 'el-tipal-6-ambientes--19391992', 'Apta crédito'],
      ['Casa', G, 'Grand Bourg 100', 220000, n, 130, n, 3, 3, 2, X, 'Logros Servicios Inmobiliarios', A + 'barrio-grand-bourg-5-ambientes--19392262', 'Dúplex con financiación'],
      ['Casa', G, 'Grand Bourg 100', 185000, n, 105, n, 2, 2, 1, 'En construcción', 'Logros Servicios Inmobiliarios', A + 'barrio-grand-bourg-4-ambientes--19883930', 'Dúplex'],
      ['Casa', G, 'Comodoro Rivadavia', 205000, n, 169, 212, 4, 2, 2, n, 'Claudia R. Yazlle Bienes Raíces', A + 'barrio-grand-bourg-5-ambientes--20881741', ''],
      ['Casa', G, 'Gonzalo 100', 158000, n, 153, n, 4, 3, 2, '5 años', 'Logros Servicios Inmobiliarios', A + 'barrio-grand-bourg-6-ambientes--19392021', 'Dúplex. Apto crédito'],
      ['Casa', T, 'Los Parrales 600', 370000, n, 258, 300, 3, 4, 2, '30 años', 'Logros Servicios Inmobiliarios', A + 'salta-6-ambientes--20121100', ''],
      ['Casa', 'San Luis', 'Recodo 100', 95000, n, 120, n, 2, 2, 2, X, 'Logros Servicios Inmobiliarios', A + 'zona-sur-4-ambientes--19940588', 'Dúplex'],
      ['Casa', C, 'España 1551', 110000, n, 100, 204.9, 3, 1, 2, '60 años', 'Gaia Inversiones Inmobiliarias', A + 'zona-centro-5-ambientes--20101513', 'En esquina, con patio'],
      ['Casa', C, 'Pasaje Mollinedo', 165000, n, 182, 250, 4, 3, 1, '40 años', 'Claudia R. Yazlle Bienes Raíces', A + 'zona-centro-5-ambientes--18688410', ''],
      ['Casa', 'Ojimoro', 'Club de Campo Ojimoro', 290000, n, 365, 1260, 5, 4, 4, '6 años', 'Logros Servicios Inmobiliarios', A + 'salta-8-ambientes--19392043', 'Club de campo'],
      ['Casa', 'Zona Sur', 'Av. Radio Nacional', 120000, n, 232, 400, 5, 3, 2, '7 años', 'Platinum Bienes Raíces', A + 'zona-sur-6-ambientes--20876845', ''],
      ['Casa', 'El Huaico', 'Benjamín Ávila 200', 160000, n, 180, n, 3, 2, 1, '12 años', 'Tres Llaves', A + 'salta-6-ambientes--19676535', 'Con patio']]),
    ...f('2026-11-30', [
      ['Departamento', T, 'Av. Reyes Católicos 1500', 110000, n, 95, n, 2, 1, n, '40 años', 'Cabanillas', D + tc + '7-ambientes--19148548', 'Muy bueno'],
      ['Departamento', T, 'Los Eucaliptus 600, piso 2', 62000, 50000, 64, n, 3, 1, 1, n, 'SJ Negocios Inmobiliarios', D + tc + '4-ambientes--19721610', ''],
      ['Departamento', T, 'Las Heras 1300, piso 5', 260000, 140000, 78, n, 1, 2, 2, n, 'Enrique Pfister Bienes Raíces', D + tc + '2-ambientes--15957159', 'Penthouse'],
      ['Departamento', T, 'Av. Las Heras 1100', 300000, 750000, 300, n, 3, 3, n, '8 años', 'Enrique Pfister Bienes Raíces', D + tc + '4-ambientes--18791772', 'Piso'],
      ['Departamento', T, 'Edificio Romar I, esquina Pueyrredón', 150000, 120000, 83, n, 2, 2, 1, '10 años', 'Soldati Conecta', D + tc + '3-ambientes--18592694', 'Con balcón'],
      ['Departamento', T, 'Planta baja en complejo cerrado', 105000, 110000, 100, n, 3, 1, n, X, 'KW Salta', D + tc + '5-ambientes--19755327', 'Cochera disponible'],
      ['Departamento', T, 'Las Heras 1200', 300000, 750000, 156, n, 3, 3, 1, '9 años', 'KW Salta', D + tc + '6-ambientes--20219902', ''],
      ['Departamento', T, 'Av. Reyes Católicos 1500', 110000, 109000, 91, n, 3, 2, n, '40 años', 'KW Salta', D + tc + '4-ambientes--20362689', ''],
      ['Departamento', T, 'Los Eucaliptus 680', 65000, n, 54, n, 2, 1, 1, '35 años', 'KW Salta', D + 'barrio-tres-cerritos--20447535', ''],
      ['Departamento', T, 'Av. Bicentenario', 85000, n, n, n, 2, 1, n, '15 años', 'Norte Propiedades', D + tc + '3-ambientes--20774644', 'Estado bueno'],
      ['Departamento', T, 'Av. Bicentenario de la Batalla de Salta 1500', 120000, 120000, 92, n, 3, 2, n, '47 años', 'RE/MAX La Linda', D + tc + '5-ambientes--20957442', ''],
      ['Departamento', C, 'Mitre 1000, piso 4', 130000, 120000, 70, n, 2, 2, 1, '5 años', 'Cayetano Fernández Soluciones Inmobiliarias', D + 'zona-centro-3-ambientes--20219174', 'Cochera descubierta'],
      ['Departamento', C, 'Pasaje Mollinedo 200, piso 4', 87000, 75000, 47, n, 1, 1, n, '12 años', 'Cayetano Fernández Soluciones Inmobiliarias', D + 'zona-centro-2-ambientes--20788169', 'La descripción dice USD 92.000: confirmar'],
      ['Departamento', C, 'Lerma 900, piso 2', 65000, 75000, 54, n, 1, 1, 1, '12 años', 'Cayetano Fernández Soluciones Inmobiliarias', D + 'zona-centro-2-ambientes--20787140', ''],
      ['Departamento', C, 'Necochea y Pueyrredón', 145000, n, n, n, 2, 2, 1, n, 'Claudia R. Yazlle Bienes Raíces', D + 'zona-centro-3-ambientes--20851239', 'Estado excelente']])
  ].map(([tipo, barrio, dir, usd, exp, m2, lote, dorm, ban, coch, estado, inmo, url, det, fecha]) => ({ op: 'Venta', mon: 'USD', id: 'p' + url.replace(/\/$/, '').match(/(\d{5,})/)[1], tipo, barrio, dir, usd, exp, m2, lote, dorm, ban, coch, estado, inmo, url, det, fecha }));
})();
// Terrenos en venta. [barrio, dirección, USD, expensas, m², frente, fondo, servicios (a agua, e energía, g gas, c cloaca), inmobiliaria, link, detalle, fecha]
const TERRENOS_EN_VENTA = (() => {
  const A = 'https://www.argenprop.com/terreno-en-venta-en-', B = 'https://www.buscainmueble.com/terreno-en-venta-en-', T = 'Tres Cerritos', L = 'San Lorenzo Chico', S = 'San Lorenzo', n = null, d1 = '2026-12-08', d2 = '2026-12-30', d3 = '2026-12-31';
  return [
    [T, 'Los Juncos 200', 88000, n, 350, 10, 35, 'aegc', 'RE/MAX NOA', A + 'barrio-tres-cerritos--21155856', 'Con escritura', d2],
    [T, '', 85000, n, 250, 20, 25, '', 'L y A Soluciones Inmobiliarias', A + 'barrio-tres-cerritos--20691206', 'Con casa prefabricada', d2],
    [L, 'Barrio privado Las Chuñas', 87000, n, 800, n, n, 'aegc', 'FullProp Negocios Inmobiliarios', A + 'san-lorenzo-chico--21022079', 'Barrio privado', d2],
    [L, 'Club de campo Las Chuñas', 115000, n, 870, n, n, 'egc', 'Casa Barón Propiedades', A + 'zona-oeste--18966524', 'Barrio privado', d1],
    [L, 'Las Chuñas', 98000, n, 900, n, n, 'aeg', 'FV Emprendimientos Inmobiliarios', A + 'san-lorenzo-chico--19713884', 'Barrio privado', d2],
    [L, 'Las Chuñas', 114000, n, 800, n, n, '', 'Trinity Propiedades', B + 'countries-y-barrios-cerrados-en-san-lorenzo--20207745', 'Barrio privado', d3],
    [L, 'Loteo Las Liebres', 110000, n, 900, n, n, 'aegc', 'Enrique Pfister Bienes Raíces', A + 'san-lorenzo-chico--19853406', '', d2],
    [L, 'Santa María de la Aguada', 170000, 230000, 3773, n, n, 'aec', 'Cayetano Fernández Soluciones Inmobiliarias', A + 'la-aguada-de-san-lorenzo--20043491', 'La descripción dice USD 172.000: confirmar', d2],
    [L, 'La Aguada', 89000, n, 3000, n, n, '', 'FV Emprendimientos Inmobiliarios', A + 'san-lorenzo-chico--19731873', '', d2],
    [L, 'Quebrada Los Nogales', 63000, 250000, 1597, 40, 40, 'ae', 'Platinum Bienes Raíces', A + 'san-lorenzo-chico--20580050', 'La descripción dice USD 64.000: confirmar', d2],
    [L, 'Quebrada Los Nogales', 110000, n, 2806.6, n, n, 'ae', 'Grupo Guitelman', A + 'san-lorenzo-chico--19244900', 'Seguridad 24 horas', d2],
    [L, 'Loteo Septiembre', 35000, n, 279, n, n, 'aegc', 'FV Emprendimientos Inmobiliarios', A + 'san-lorenzo-chico--19732107', '', d2],
    [L, 'Club de campo La Arbolada', 75000, n, 1250, n, n, 'egc', 'Casa Barón Propiedades', A + 'zona-oeste--20520736', 'En esquina', d1],
    [L, 'Praderas de San Lorenzo', 145000, n, 1445, n, n, 'aegc', 'Vértices Propiedades', A + 'praderas-de-san-lorenzo--20849508', 'La descripción dice USD 160.000: confirmar', d1],
    [L, 'Praderas de San Lorenzo', 140000, 350000, 1239, 31, 40, 'ae', 'Grupo Guitelman', A + 'san-lorenzo-chico--20620904', 'Barrio privado', d2],
    [L, 'Praderas de San Lorenzo', 140000, n, 1240, n, n, 'aegc', 'Concreta Bienes Raíces', A + 'zona-centro--21150914', 'Barrio privado', d2],
    [S, 'Urbanización Buen Clima', 17000, n, 250, 10, 25, 'aec', 'Miralpeixg', A + 'san-lorenzo--20661185', '', d2],
    [S, 'Calle José 100, Villa San Lorenzo', 110000, n, 1200, 26.78, 44.81, 'aec', 'Logros Servicios Inmobiliarios', A + 'san-lorenzo--19798854', '', d2],
    [S, 'Finca La Montaña, ruta 28 km 8,7', 148000, n, 1342, n, n, '', 'Netco Real Estate', A + 'san-lorenzo--19672990', '', d2],
    [S, 'Finca La Montaña, ruta 28 km 8,7', 350000, n, 2661, n, n, '', 'Netco Real Estate', A + 'san-lorenzo--20527081', '', d2],
    [S, 'Barrio Parques, ruta 28 km 8', 250000, n, 2300, n, n, '', 'Netco Real Estate', A + 'san-lorenzo--19218869', '', d2],
    [S, 'Mariano Moreno y pasaje Lily Arias', 82500, n, 1569, 25, 32, 'ae', 'Grupo Guitelman', A + 'san-lorenzo--20369474', '', d2],
    [S, 'Barrio Los Zarzos', 85000, n, 2600, n, n, 'aegc', 'Grupo Guitelman', A + 'san-lorenzo--20216271', '', d2],
    [S, '', 35000, n, 1300, 32, 38, 'ae', 'Grupo Guitelman', A + 'san-lorenzo--20216226', 'La descripción dice USD 42.000: confirmar', d2],
    ['Castellanos', 'Ruta 28, km 11', 500000, n, 5000, n, n, '', 'Grupo Guitelman', A + 'san-lorenzo--20223634', '', d2],
    ['Grand Bourg', '', 130000, n, 970.7, 20, 48, 'ae', 'Logros Servicios Inmobiliarios', A + 'barrio-grand-bourg--20163972', 'En otro portal figura a USD 140.000: confirmar', d1],
    ['San Luis', 'San Luis Chico, circunvalación oeste', 53000, n, 600, 20, 30, 'aegc', 'Logros Servicios Inmobiliarios', A + 'san-luis--19392052', 'Lotes desde 600 m²', d2],
    ['San Luis', 'San Luis Chico', 48000, n, 600, n, n, '', 'Concreta Bienes Raíces', A + 'zona-centro--21150975', 'Lotes desde 600 m²', d2],
    ['San Luis', 'Ruta 51', 200000, n, 5000, n, n, '', 'Pancho Cornejo y Asociados', A + 'zona-centro--19162280', '', d2],
    ['La Verbena', 'Calle 39, lote 4', 35000, n, 600, n, n, '', 'Concreta Bienes Raíces', A + 'zona-centro--21151004', 'Servicios soterrados', d2],
    ['La Verbena', 'Calle 13, lote 4', 36000, n, 600, n, n, '', 'Concreta Bienes Raíces', A + 'zona-centro--21151008', 'Servicios soterrados', d2],
    ['El Aybal', 'Club de campo El Aybal', 59000, n, 1748, 50, 32, 'aeg', 'Logros Servicios Inmobiliarios', A + 'salta--19392244', 'Club de campo', d1],
    ['Zona Oeste', 'Av. Circunvalación Papa Juan XXIII', 66000, n, 400, 10, 40, 'aegc', 'Asesorarte Inmobiliaria', A + 'salta--20164397', 'Salida a dos calles', d2],
    ['Zona Oeste', 'Barrio Nuestra Señora del Carmen', 25000, n, 200, 8, 25, 'aec', 'Platinum Bienes Raíces', A + 'salta--20925931', '', d2],
    ['Zona Oeste', 'Eko Distrito, circunvalación oeste', 18000, n, 450, 12, 38, 'aegc', 'Logros Servicios Inmobiliarios', A + 'salta--19392372', 'Con financiación', d1],
    ['Zona Sur', 'Loteo Las Marías', 27999, n, 248, 15, 16, 'aegc', 'Platinum Bienes Raíces', A + 'zona-sur--19815601', '', d1],
    ['Zona Sur', 'Olmos 360, camino a Cerrillos', 24300, n, 300, 10, 30, 'aeg', 'Logros Servicios Inmobiliarios', A + 'salta--19392343', 'Con financiación', d1],
    ['Zona Norte', 'Punta Norte Urban Valley, ruta 9', 54000, n, 600, n, n, 'aegc', 'Escudero Estrategias Inmobiliarias', A + 'zona-norte--20681119', 'Lotes desde 600 m²', d2],
    ['Centro', 'Zuviría 1500', 200000, n, 612, 12, 51, '', 'Enrique Pfister Bienes Raíces', A + 'zona-centro--17007515', 'Publicado como apto para edificio', d2],
    ['Centro', 'Buenos Aires 500', 360000, n, 470, 10, 47, '', 'Enrique Pfister Bienes Raíces', A + 'zona-centro--17121004', 'Con galpón', d2],
    ['Centro', 'Lerma 200', 1100000, n, 1258, 17, 74, '', 'Enrique Pfister Bienes Raíces', A + 'zona-centro--16094374', 'Microcentro', d2],
    ['Centro', 'Zuviría 400', 550000, n, 819, n, n, '', 'Gottling Consultora Inmobiliaria', A + 'zona-centro--19725400', 'Casa para demoler', d2],
    ['Vaqueros', 'Cerros de Buena Salta', 38000, n, 1296.9, 20, 21.5, 'ae', 'Platinum Bienes Raíces', A + 'vaqueros--19163774', '', d2]
  ].map(([barrio, dir, usd, exp, lote, frente, fondo, sv, inmo, url, det, fecha]) => ({ op: 'Venta', mon: 'USD', tipo: 'Terreno', id: 'p' + url.match(/--(\d+)$/)[1], barrio, dir, usd, exp, m2: null, lote, frente, fondo, sv, dorm: 0, ban: 0, coch: null, estado: null, inmo, url, det, fecha }));
})();
// Alquileres. [tipo, barrio, dirección, moneda, precio mensual, expensas, m², dormitorios, baños, cocheras, estado, inmobiliaria, link, detalle, fecha]
const ALQUILERES = (() => {
  const D = 'https://www.argenprop.com/departamento-en-alquiler-en-', H = 'https://www.argenprop.com/casa-en-alquiler-en-', T = 'Tres Cerritos', C = 'Centro', G = 'Grand Bourg', n = null, CF = 'Cayetano Fernández Soluciones Inmobiliarias', CB = 'Casa Barón Propiedades', CS = 'Casiana Severio Adm. de Propiedades', CY = 'Claudia R. Yazlle Bienes Raíces', EP = 'Enrique Pfister Bienes Raíces', GG = 'Grupo Guitelman', FV = 'FV Emprendimientos Inmobiliarios', M = 'Monoambiente';
  const f = (fecha, a) => a.map(x => [...x, fecha]);
  return [...f('2026-12-18', [
    ['Departamento', C, 'Alsina 300, piso 3', 'USD', 800, 270000, 72, 2, 2, 1, '7 años', CF, D + 'zona-centro-3-ambientes--20975613', 'Amoblado'],
    ['Departamento', C, 'Deán Funes 700, piso 1', 'ARS', 650000, 80000, 40, 1, 1, 0, '7 años', CF, D + 'zona-centro-2-ambientes--21042983', 'Amoblado'],
    ['Departamento', C, 'Alsina 200, piso 6', 'ARS', 600000, 130000, 30, 0, 1, 1, '3 años', CF, D + 'zona-centro-1-ambiente--20458699', M + ' amoblado'],
    ['Departamento', C, 'Lerma 900, piso 2', 'ARS', 580000, 90000, 54, 1, 1, 1, '12 años', CF, D + 'zona-centro-2-ambientes--20787140', ''],
    ['Departamento', C, '20 de Febrero 1400', 'ARS', 700000, 165000, n, 1, 1, 1, n, CB, D + 'salta-2-ambientes--21076436', 'Asador y pileta'],
    ['Departamento', 'Zona Oeste', 'República de Siria 1200', 'ARS', 550000, 70000, n, 1, 1, n, n, CB, D + 'zona-oeste-2-ambientes--20755021', 'Planta baja'],
    ['Departamento', C, 'Belgrano 1500', 'ARS', 600000, 60000, n, 1, 1, n, n, CS, D + 'zona-centro-2-ambientes--20942185', ''],
    ['Departamento', 'Zona Terminal', 'Talavera 100', 'ARS', 700000, 200000, 69, 3, 1, 1, n, 'Platinum Bienes Raíces', D + 'salta-4-ambientes--21028376', ''],
    ['Departamento', C, 'Av. Asunción 100, planta baja', 'ARS', 480000, 72000, 30, 1, 1, 1, '4 años', 'Tres Llaves', D + 'salta-2-ambientes--20861642', ''],
    ['Departamento', C, 'Zuviría 1400', 'ARS', 800000, 145000, n, 2, 1, 1, n, CB, D + 'salta-3-ambientes--20972776', 'Con balcón'],
    ['Departamento', C, '20 de Febrero 800', 'ARS', 650000, 100000, n, 0, 1, n, '8 años', 'Vértices Propiedades', D + 'salta-1-ambiente--20849503', M + ' amoblado'],
    ['Departamento', C, 'Uriburu 300', 'ARS', 220000, n, n, 0, 1, n, n, 'Arias Propiedades', D + 'salta-1-ambiente--17998085', M],
    ['Departamento', 'Zona Sur', 'Barrio Juan Pablo II', 'ARS', 600000, 20000, 64, 3, 1, 0, n, 'Inmobiliaria Cumbres', D + 'zona-centro-4-ambientes--20662465', ''],
    ['Departamento', 'El Huaico', 'Francisco Corbalán 100', 'ARS', 390000, 5000, n, 0, 1, 1, '15 años', CS, D + 'zona-centro-1-ambiente--18449323', M],
    ['Departamento', 'Zona Oeste', 'Entre Ríos 1900, pasaje Los Arrieros', 'ARS', 750000, n, 75, 2, 2, n, '15 años', 'Asesorarte Inmobiliaria', D + 'zona-oeste-1-ambiente--21093831', ''],
    ['Departamento', C, 'San Juan 500', 'ARS', 750000, 90000, 60, 2, 1, n, '30 años', 'Grupo Vesta Inmobiliaria', D + 'zona-centro-2-ambientes--21010231', ''],
    ['Departamento', C, 'Caseros 1700', 'ARS', 800000, n, n, 2, 2, n, n, CY, D + 'zona-centro-3-ambientes--20996997', ''],
    ['Departamento', C, 'Pasaje Mollinedo 200', 'ARS', 700000, 100000, n, 0, 1, n, n, CY, D + 'zona-centro-1-ambiente--20995172', M + ' amoblado']]),
  ...f('2026-12-14', [
    ['Casa', G, '', 'ARS', 1200000, n, n, 2, 1, 1, n, 'FullProp Negocios Inmobiliarios', H + 'barrio-grand-bourg-4-ambientes--21021954', 'Dúplex'],
    ['Casa', G, 'Gonzalo Saravia 100', 'ARS', 1900000, 80000, 154, 3, 3, 1, 'A estrenar', CF, H + 'barrio-grand-bourg-4-ambientes--20684752', 'Tríplex'],
    ['Casa', C, 'Vicente López 700', 'ARS', 1300000, n, n, 3, 2, n, n, CY, H + 'zona-centro-4-ambientes--20926256', 'Una planta'],
    ['Casa', T, 'Los Cebiles', 'USD', 1400, n, 250, 2, 2, 1, '12 años', EP, H + 'barrio-tres-cerritos-3-ambientes--20752746', 'Dúplex'],
    ['Casa', C, 'Del Milagro 400', 'ARS', 1300000, n, n, 2, 1, n, n, 'BVA Propiedades', H + 'salta--21006234', 'Zona Monumento a Güemes'],
    ['Casa', T, 'Los Inciensos 100', 'USD', 1500, n, 305, 4, 6, n, '15 años', 'RH Servicios Inmobiliarios', H + 'barrio-tres-cerritos-10-ambientes--20961094', ''],
    ['Casa', C, 'Vía Aurelia', 'ARS', 1100000, n, n, 2, 2, 1, n, CS, H + 'zona-centro-3-ambientes--19238677', 'Dúplex'],
    ['Casa', T, 'Los Eucaliptos', 'ARS', 2000000, n, 280, 3, 3, 2, '40 años', EP, H + 'barrio-tres-cerritos-4-ambientes--20755407', ''],
    ['Casa', 'Portezuelo Sur', 'Corina Lona 700', 'ARS', 1100000, n, 195, 3, 2, 1, '30 años', EP, H + 'zona-centro-4-ambientes--6007457', ''],
    ['Casa', C, 'Lerma', 'ARS', 3000000, n, 355, 3, 2, 2, n, CS, H + 'zona-centro-4-ambientes--17615125', 'Terreno de 860 m²'],
    ['Casa', T, 'Los Mandarinos 100', 'ARS', 2000000, n, 240, 3, 2, 1, '25 años', FV, H + 'barrio-tres-cerritos-4-ambientes--19732938', 'Con pileta'],
    ['Casa', C, 'Ejército del Norte 54', 'ARS', 1200000, 50000, 98, 3, 3, 1, '20 años', FV, H + 'zona-centro-4-ambientes--19899119', 'Dúplex'],
    ['Casa', G, '', 'ARS', 1300000, n, 120, 2, 3, 1, '4 años', FV, H + 'barrio-grand-bourg-3-ambientes--21051100', 'Dúplex'],
    ['Casa', C, '', 'USD', 2500, n, 350, 7, 4, 2, n, GG, H + 'salta-11-ambientes--20620892', ''],
    ['Casa', T, 'Los Paraísos 319', 'USD', 1500, n, 226, 4, 4, 2, '45 años', GG, H + 'salta-8-ambientes--20840825', ''],
    ['Casa', C, 'Paseo Güemes', 'ARS', 2200000, n, 175, 7, 2, n, '40 años', GG, H + 'salta-10-ambientes--20825592', ''],
    ['Casa', G, '', 'ARS', 1150000, n, 120, 3, 2, 1, n, GG, H + 'barrio-grand-bourg-4-ambientes--20590383', 'Dúplex']])
  ].map(([tipo, barrio, dir, mon, usd, exp, m2, dorm, ban, coch, estado, inmo, url, det, fecha]) => ({ op: 'Alquiler', mon, tipo, id: 'a' + url.match(/--(\d+)$/)[1], barrio, dir, usd, exp, m2, lote: null, dorm, ban, coch, estado, inmo, url, det, fecha }));
})();
PROPIEDADES.push(...TERRENOS_EN_VENTA, ...ALQUILERES);
// Novedades de cada viernes (novedades.json): avisos nuevos, cambios de precio, fechas y bajas, por id
const NOVEDADES = {};
function alDia(a) { const b = new Set(NOVEDADES.bajas || []), c = NOVEDADES.cambios || {}; return a.filter(x => !b.has(x.id)).map(x => c[x.id] ? { ...x, ...c[x.id] } : x) }
PROPIEDADES.push(...(NOVEDADES.altas || []).map(x => ({ dir: '', exp: null, m2: null, lote: null, frente: null, fondo: null, dorm: null, ban: null, coch: null, estado: null, det: '', sv: '', mon: 'USD', ...x })));
PROPIEDADES.splice(0, PROPIEDADES.length, ...alDia(PROPIEDADES));
// Los lotes en venta también alimentan la comparación de precios de terrenos
if (typeof COMPARABLES !== 'undefined') COMPARABLES.push(...PROPIEDADES.filter(t => t.tipo === 'Terreno' && t.op === 'Venta' && t.lote).map(t => ({ id: t.id, barrio: t.barrio, ubic: t.dir || t.barrio, m2: t.lote, precio: t.usd, portal: t.inmo, fecha: t.fecha })));
if (typeof module !== 'undefined') module.exports = PROPIEDADES;
