# Estudio del teórico · Licencia de armas D/E

Web estática para preparar la prueba teórica de las licencias de armas **D** (rifles de caza mayor) y **E** (escopetas) de la Guardia Civil.

- **423 preguntas literales** del banco público de la Guardia Civil (temas I a VII), con la respuesta oficial.
- **Plan de 4 semanas** ordenado por rendimiento: primero los temas que más preguntas dan por pregunta estudiada (VII, I y IV).
- **Modo aprendizaje** (solución al momento), **modo examen** por tema y **solo no dominadas**.
- **Simulacro real**: 20 preguntas, 20 minutos, apto con 16, reparto por temas del programa oficial.
- **Repaso de fallos** (repetición espaciada: una pregunta se domina al acertarla 3 veces seguidas).
- Claves de cada tema y esquemas (escopeta, rifle, cartucho, categorías, licencias).
- El progreso se guarda en el navegador (localStorage). Se puede exportar e importar.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `licencia-armas`).
2. Sube el contenido de esta carpeta a la raíz del repositorio (botón *Add file → Upload files*).
3. En *Settings → Pages*, elige *Deploy from a branch*, rama `main`, carpeta `/ (root)`.
4. En un minuto estará en `https://<tu-usuario>.github.io/licencia-armas/`.

También funciona abriendo `index.html` directamente en el navegador.

## Estructura

```
index.html          página única
css/style.css       estilos (modo claro y oscuro)
js/app.js           lógica: plan, test, simulacro, fallos, progreso
data/temas.js       temas, peso en el examen y claves de estudio
data/preguntas.js   banco de 423 preguntas (texto literal y respuesta oficial)
img/*.svg           esquemas
```

## Fuentes

- Programa y cuestionarios oficiales: https://web.guardiacivil.es/es/tramites/autorizaciones-de-armas-y-explosivos/controldearmas/pruebas_licenciasarmas/Programa_prueba_teorica_D__E_y_AEM/
- Resolución de la DGGC de 19-10-1998 (BOE-A-1998-27988): 20 preguntas, apto con 16.

Las cifras del tema V (multas y plazos) siguen la normativa antigua que recoge el banco oficial; para el examen valen las del banco.
Herramienta de estudio no oficial.
