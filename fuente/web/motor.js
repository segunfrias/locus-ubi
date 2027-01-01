// Motor de scoring de Locus Ubi. Reproduce la Etapa K.3.2 del Plan de Negocios (Tabla 30) y sus supuestos (Tabla 34).
const Motor = (() => {
  const clamp = x => Math.max(0, Math.min(1, x));
  const ok = v => typeof v === 'number' && isFinite(v);
  const mediana = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : null; };
  const SUP = { tasa: 12.5, costo: 1250, costoFecha: '2026-11-27', venta: 2100, fot: 1.5, vendible: 80, indirectos: 10, comercial: 4, impuestos: 3.5, adquisicion: 6, reventa: 4 };
  const DIMS = [
    { k: 'identidad', n: 'Identidad del lugar', p: 20, subs: [['I1', 'Accesibilidad y transporte', 40], ['I2', 'Servicios y equipamiento', 40], ['I3', 'Consolidación de la zona', 20]] },
    { k: 'normativa', n: 'Normativa', p: 25, subs: [['N1', 'Uso permitido', 40], ['N2', 'Parámetros edificables', 30], ['N3', 'Aptitud ambiental', 20], ['N4', 'Parcela mínima y frente', 10]] },
    { k: 'economico', n: 'Económico', p: 20, subs: [['E1', 'Precio relativo', 70], ['E2', 'Relación suelo y construcción', 30]] },
    { k: 'financiero', n: 'Financiero', p: 25, subs: [['F1', 'VAN relativo', 40], ['F2', 'TIR', 30], ['F3', 'Robustez', 30]] },
    { k: 'riesgo', n: 'Riesgo', p: 10, subs: [['R1', 'Consistencia de la información', 40], ['R2', 'Profundidad de mercado', 30], ['R3', 'Dominio y gravámenes', 30]] }
  ];
  function tir(f) {
    const v = r => f.reduce((s, x, i) => s + x / Math.pow(1 + r, i), 0);
    let a = -0.99, b = 10; if (v(a) * v(b) > 0) return null;
    for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (v(a) * v(m) <= 0) b = m; else a = m; }
    return (a + b) / 2;
  }
  function flujo(precio, sup, fot, venta, S) {
    const t = S.tasa / 100, cons = sup * fot, vend = cons * S.vendible / 100, ing = vend * venta;
    const lote = precio * (1 + S.adquisicion / 100), obra = cons * S.costo, oi = obra * (1 + S.indirectos / 100), com = ing * (S.comercial + S.impuestos) / 100;
    const eg = [lote, .6 * oi + .25 * com, .4 * oi + .75 * com], fl = [-lote, .25 * ing - eg[1], .75 * ing - eg[2]];
    const va = a => a.reduce((s, x, i) => s + x / Math.pow(1 + t, i), 0);
    const total = lote + oi + com, factor = vend * (1 - (S.comercial + S.impuestos) / 100) * (.25 / (1 + t) + .75 / (1 + t) ** 2);
    const equilibrio = (lote + oi * (.6 / (1 + t) + .4 / (1 + t) ** 2)) / factor;
    return { cons, vend, ing, lote, obra, total, margen: (ing - total) / total, fl, van: va(fl), vae: va(eg), tir: tir(fl), equilibrio };
  }
  function evaluar(d, comps, S) {
    const s = {}, x = {}, sup = d.sup, precio = d.precio;
    const pm2 = ok(sup) && sup > 0 && ok(precio) && precio > 0 ? precio / sup : null; x.pm2 = pm2;
    // Identidad
    if (ok(d.dist)) s.I1 = 100 * clamp((1500 - d.dist) / 1200);
    const sv = ['agua', 'energia', 'gas', 'cloaca'].map(k => d[k]), eq = ['salud', 'educacion'].map(k => d[k]);
    if ([...sv, ...eq].every(v => v === 'si' || v === 'no')) s.I2 = 100 * (.7 * sv.filter(v => v === 'si').length / 4 + .3 * eq.filter(v => v === 'si').length / 2);
    if (ok(d.consol)) s.I3 = 100 * clamp(d.consol / 100);
    // Normativa
    const m = (v, o) => v in o ? o[v] : undefined;
    const set = (k, v) => { if (v !== undefined) s[k] = v; };
    x.fot = ok(d.fotProy) && d.fotProy > 0 ? d.fotProy : S.fot;
    set('N1', m(d.uso, { permitido: 100, condicionado: 50, prohibido: 0 }));
    if (ok(d.fotPerm)) s.N2 = 100 * Math.min(1, d.fotPerm / x.fot);
    set('N3', m(d.ambiental, { sin: 100, condicionantes: 50, noapta: 0 }));
    set('N4', m(d.parcela, { cumple: 100, estrategico: 40, nocumple: 0 }));
    const veto = [d.uso === 'prohibido' && 'El uso pretendido está prohibido en el distrito', d.ambiental === 'noapta' && 'La parcela está en un área no apta', d.parcela === 'nocumple' && 'La parcela no cumple la superficie o el frente mínimos'].filter(Boolean);
    // Comparables: mismo barrio, superficie dentro de ±40 %, sin contar el propio aviso
    const nb = t => (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
    x.comps = ok(sup) && sup > 0 ? comps.filter(c => c.id !== d.comp && nb(c.barrio) === nb(d.barrio) && c.m2 >= sup * .6 && c.m2 <= sup * 1.4) : [];
    x.cercanos = x.comps.length; if (d.amp && x.cercanos < 3) x.comps = d.amp;
    x.med = mediana(x.comps.map(c => c.precio / c.m2));
    // Económico
    if (pm2 && x.comps.length >= 3) { x.r = pm2 / x.med; s.E1 = 100 * clamp((1.15 - x.r) / .3); }
    if (pm2) { x.q = pm2 / S.costo; s.E2 = 100 * clamp((.4 - x.q) / .3); }
    // Financiero
    if (pm2) {
      x.venta = ok(d.venta) && d.venta > 0 ? d.venta : S.venta;
      const f = x.f = flujo(precio, sup, x.fot, x.venta, S);
      x.fots = [Math.max(.25, x.fot - .5), x.fot, x.fot + .5]; x.ventas = [-300, 0, 300, 600].map(i => x.venta + i);
      x.grid = x.fots.map(a => x.ventas.map(b => flujo(precio, sup, a, b, S).van));
      s.F1 = 100 * clamp((f.van / f.vae + .1) / .2);
      s.F2 = f.tir === null ? 0 : 100 * clamp((f.tir - S.tasa / 100) / (.3 - S.tasa / 100));
      s.F3 = 100 * x.grid.flat().filter(v => v > 0).length / 12;
      if (x.med) x.reventa = x.med * sup * (1 - S.reventa / 100) / (1 + S.tasa / 100) ** 2 - f.lote;
    }
    // Riesgo
    x.pruebas = [];
    if (ok(sup) && ok(d.frente) && ok(d.fondo)) x.pruebas.push({ n: 'superficie', dif: Math.abs(sup - d.frente * d.fondo) / sup });
    if (ok(precio) && ok(d.precio2)) x.pruebas.push({ n: 'precio', dif: Math.abs(precio - d.precio2) / Math.max(precio, d.precio2) });
    if (x.pruebas.length) s.R1 = 100 * x.pruebas.filter(p => p.dif <= .05).length / x.pruebas.length; else if (ok(d.r1)) s.R1 = d.r1;
    if (ok(sup)) s.R2 = 100 * Math.min(1, x.cercanos / 6);
    set('R3', m(d.dominio, { libre: 100, observaciones: 50, graves: 0 }));
    // Integración
    let cob = 0, pts = 0;
    const dims = DIMS.map(D => {
      const disp = D.subs.filter(q => q[0] in s), w = disp.reduce((a, q) => a + q[2], 0);
      const v = w >= 50 ? disp.reduce((a, q) => a + q[2] * s[q[0]], 0) / w : null;
      if (v !== null) { cob += D.p; pts += D.p * v / 100; }
      return { ...D, v, w };
    });
    const score = cob ? pts / cob * 100 : null, min = pts, max = pts + 100 - cob;
    const cat = veto.length ? 'veto' : cob < 70 ? 'falta' : score >= 75 ? 'alta' : score >= 55 ? 'cond' : score >= 40 ? 'verif' : 'baja';
    return { s, x, dims, cob, score, min, max, cat, veto };
  }
  return { evaluar, flujo, mediana, SUP, DIMS };
})();
if (typeof module !== 'undefined') module.exports = Motor;
