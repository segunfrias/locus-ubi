# Actualización de los viernes

La app lee los avisos de `web/propiedades.js` y `web/entorno.js`. Esos archivos no se tocan: las novedades van en `web/novedades.json`, que se acumula semana a semana.

```json
{
 "leido": "2027-01-08",
 "altas": [{"id":"p21159999","op":"Venta","tipo":"Casa","mon":"USD","barrio":"Tres Cerritos","dir":"Los Tilos 100","usd":130000,"exp":null,"m2":145,"lote":250,"dorm":3,"ban":2,"coch":1,"estado":null,"inmo":"Casa Barón Propiedades","url":"https://…--21159999","det":"Con quincho","fecha":"2027-01-08"}],
 "cambios": {"p20609117":{"usd":125000,"fecha":"2027-01-08"}},
 "bajas": ["p19140513"]
}
```

- `id`: `p` (venta) o `a` (alquiler) más el número del aviso. `op`: Venta o Alquiler. `tipo`: Casa, Departamento o Terreno. `mon`: USD o ARS. `usd` es el precio en esa moneda. `exp`: expensas en pesos.
- Lo que el aviso no dice va en `null`. Nunca estimarlo.
- `cambios`: precio nuevo y la fecha de lectura. Si el precio sigue igual, solo `fecha`.
- `bajas`: solo si la página del aviso dice que terminó o ya no existe. Que no aparezca en un listado, o que la página no abra, no alcanza.
- `barrio`: con el nombre que ya usa la app (`python3 fuente/actualizar.py --lista`). Si el aviso no permite saberlo, usar la zona que dice: Zona Sur, Zona Oeste, Centro.
- `inmo`: nombre comercial. Los avisos de particulares no se cargan, para no guardar nombres de personas.
- No copiar textos ni fotos de los avisos: `det` son pocas palabras propias.

Armar y probar: `python3 fuente/actualizar.py`. Si algo falla no cambia `app/`.

No subir nunca: firma del APK, códigos de acceso ni claves. El APK no se rehace los viernes: el celular baja solo lo de `app/`.
