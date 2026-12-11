# Práctica 4: Métricas DORA

Medí las cuatro métricas DORA sobre el historial de `EP3 Pipeline` en la rama `main`, entre el 27/11 y el 10/12 (14 días).
Repositorio medido: [AUY1102-EP3](https://github.com/jucarvajalg-jpg/AUY1102-EP3-ju.carvajalg-jpg-ma.guaquiante/actions)

| Métrica | Cálculo | Resultado | Nivel |
|---|---|---|---|
| Frecuencia de despliegue | 4 despliegues en 14 días | 2 por semana | Alto |
| Lead time de cambios | Mediana de 1,5 / 2,6 / 22,1 / 356,8 min | 12 min | Élite |
| Tasa de fallo de cambios | 2 ejecuciones fallidas de 6 en `main` | 33 % | Medio |
| Tiempo de recuperación | De la primera falla (13:21) al despliegue correcto (13:33) | 12 min | Élite |

**Nivel del equipo: Alto.** Dos métricas están en élite, una en alto y una en medio.

## Criterios y límites
- La hora de publicación es aproximada (inicio de la ejecución más su duración). Horas en GMT-3.
- Las dos fallas fueron por YAML inválido y no llegaron a producción. Con la definición estricta de DORA (despliegues que fallan en producción) la tasa sería 0 %; aquí se mide sobre el pipeline.
- La muestra es pequeña (6 ejecuciones de un trabajo académico).

| Métrica | Élite | Alto | Medio | Bajo |
|---|---|---|---|---|
| Frecuencia | varias al día | diaria a semanal | semanal a mensual | menos que mensual |
| Lead time | < 1 día | 1 día a 1 semana | 1 semana a 1 mes | > 1 mes |
| Tasa de fallo | 0-15 % | 16-30 % | 31-45 % | > 45 % |
| Recuperación | < 1 hora | < 1 día | < 1 semana | > 1 semana |

## Mejora propuesta
Validar el workflow con `actionlint` antes de cada push, para detectar un YAML inválido en el computador.

## Cómic
![Cómic DORA](comic/comic-dora.png)

Cómic generado con ayuda de IA (Claude) usando capturas reales.

## Evidencias
[Planilla](evidencias/metricas-dora.csv) · [Capturas](evidencias/capturas/)

![](evidencias/capturas/01-historial-27nov.png)

![](evidencias/capturas/02-error-yaml.png)

![](evidencias/capturas/03-registro-dora.png)
