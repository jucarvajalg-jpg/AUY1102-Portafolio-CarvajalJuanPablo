# Práctica 5: Seguridad en el pipeline (Guía 3.2.4)

Revisé la seguridad del repositorio de la Evaluación 3 con CodeQL, Dependabot y Secret scanning.
Dependabot detectó vulnerabilidades en `urllib3` y `requests`, versiones antiguas puestas a propósito.
Por ejemplo, la alerta #15 de `urllib3`, de gravedad alta (8.9 de 10).
Las corregí fusionando los pull requests de Dependabot: quedaron 18 alertas cerradas y 0 abiertas.
CodeQL (`security-extended`) y Secret scanning no muestran alertas. Además activé Push protection.

- [Repositorio analizado](https://github.com/jucarvajalg-jpg/AUY1102-EP3-ju.carvajalg-jpg-ma.guaquiante)
- Correcciones: [PR #2, urllib3 1.24.1 → 2.8.0](https://github.com/jucarvajalg-jpg/AUY1102-EP3-ju.carvajalg-jpg-ma.guaquiante/pull/2) y [PR #3, requests 2.19.1 → 2.33.0](https://github.com/jucarvajalg-jpg/AUY1102-EP3-ju.carvajalg-jpg-ma.guaquiante/pull/3)

## Cómic
![Cómic de seguridad](comic/comic-seguridad.png)

Cómic generado con ayuda de IA (Claude) usando capturas reales.

## Evidencias

![](evidencias/capturas/01-dependabot-config.png)

![](evidencias/capturas/01b-secret-protection.png)

![](evidencias/capturas/02-codeql.png)

![](evidencias/capturas/03-alertas.png)

![](evidencias/capturas/04-detalle-alerta.png)

![](evidencias/capturas/05-correccion.png)

![](evidencias/capturas/06-secret-scanning.png)
