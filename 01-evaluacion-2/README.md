# AUY1102-Portafolio-CarvajalJuanPablo
# Práctica 1: Evaluación 2 (pruebas unitarias)

Esta práctica reúne dos trabajos de pruebas unitarias.

## 1. Pruebas sobre AUY1102-Pipeline

Escribí pruebas unitarias para la clase `DateValueObject`, que no tenía ninguna.
Las pruebas revelaron un error real: la validación de fechas estaba invertida y rechazaba las fechas válidas.
Corregí el error quitando un `!` en `checkDateIsValue` y las pruebas pasaron de rojo a verde.

- Repositorio de trabajo (mi fork): https://github.com/jucarvajalg-jpg/AUY1102-Pipeline
- Rama: `practica/01-pruebas-date`
- Archivos: `BirthDate.ts`, `isBeforeThisDate.test.ts` y `date-value-object.ts` (corregido) en `evidencias/`.

![Tests en rojo](01-evaluacion-2/evidencias/captura-rojo_1.png)
![Tests en rojo](01-evaluacion-2/evidencias/captura-rojo_2.png)
![Tests en verde](01-evaluacion-2/evidencias/captura-verde.png)

## 2. Evidencia complementaria: BiblioTech (Evaluación Parcial 2)

Pruebas unitarias con pytest sobre el sistema BiblioTech. En un commit anterior fallaban 2 pruebas (17 pasando);
tras las correcciones pasan las 29.

- Repositorio: https://github.com/jucarvajalg-jpg/auy1102-ep2-Carvajal-Guaquiante
- Archivos de prueba y capturas en `evidencias/bibliotech/`.

![BiblioTech en rojo](01-evaluacion-2/evidencias/bibliotech/Captura_A_rojo.png)
![BiblioTech en verde](01-evaluacion-2/evidencias/bibliotech/Captura_B_verde.png)

## Cómic

El cómic está en la carpeta `comic/`.