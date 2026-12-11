# Práctica 3: Pipeline con GitHub Actions

Workflow de integración continua que se activa con cada push. Ejecuta las pruebas unitarias de la calculadora
con pytest. Si una prueba falla, la ejecución queda en rojo y se detecta el error; al corregirlo, vuelve a verde.

- Workflow en este repositorio: `.github/workflows/ci.yml` (copia en `evidencias/ci.yml`)
- Ejecuciones: https://github.com/jucarvajalg-jpg/AUY1102-Portafolio-CarvajalJuanPablo/actions
- Pipeline completo de la Evaluación 3 (pruebas, CodeQL y despliegue a Pages):
  https://github.com/jucarvajalg-jpg/AUY1102-EP3-ju.carvajalg-jpg-ma.guaquiante

## Evidencias

Ejecución en verde:
![Verde](evidencias/capturas/01-ejecucion-verde.png)

Ejecución en rojo:
![Rojo](evidencias/capturas/03-ejecucion-roja.png)

Detalle del fallo:
![Detalle](evidencias/capturas/04-detalle-fallo.png)

Historial (verde, rojo, verde):
![Historial](evidencias/capturas/05-historial.png)

## Comic


![](comic/Comic3_AUY1102_Pagina1.png)


![](comic/Comic3_AUY1102_Pagina2.png)
