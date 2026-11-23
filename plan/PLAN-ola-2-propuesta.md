# Tarjetica v2 · Plan de ejecución para Claude

> Fuente única de ejecución: `C:\OPS\_VelOS\proyectos\tarjetica\plan\PLAN-ola-2-propuesta.md`.
> Alcance P1–P12 aprobado el 2026-09-16. Revisión técnica integrada a petición del dueño después del debate Codex + Sol high; incluye modularidad y consumo por agentes de OPS.
> La copia `C:\Users\OswyDesktop.0\.claude\plans\piped-stirring-horizon.md` es histórica. No sobrescribir este documento con ella.
> Reemplaza el esqueleto anterior; `PRP-TD-002` se promueve a PRP vivo de v2 en R2 (decisión D1). G1 de recuperación: el dueño eligió la opción A el 2026-09-16 (ver `DECISIONES.md`); C1 la implementa, no la re-pregunta.

## CÓMO EMPEZAR

**Claude: Opus.H, director.** Frase revisada el 2026-09-16 por Fable con Johann (sobre la frase de Astra): agrega G1 decidido, alcance de sesión, aislamiento en worktree, guardas de secretos y de historial, agent-ready sin unidad nueva y régimen de documentación SDD. Permisos de la sesión: edición y git local en el repo de tarjetica y su worktree; push, deploy, fusión y comandos de Vercel/Neon denegados.

Frase autosuficiente para pegar en Claude:

```text
Ejecuta el plan de Tarjetica en C:\OPS\_VelOS\proyectos\tarjetica (repo git propio y PÚBLICO).

Lee primero C:\OPS\.agents\ops\BOOTSTRAP.md, POLICY.md y catalog.json, y las instrucciones del proyecto (hereda C:\OPS\_VelOS\proyectos\CLAUDE.md; tarjetica no tiene CLAUDE.md propio). Ejecuta mem_context de Engram para el proyecto ops.

Después lee completo:
- C:\OPS\_VelOS\proyectos\tarjetica\plan\PLAN-ola-2-propuesta.md (fuente única; gobierna v2)
- C:\OPS\_VelOS\proyectos\tarjetica\plan\PROGRESS.md
- C:\OPS\_VelOS\proyectos\tarjetica\plan\REVISION-v2-2026-09-16.md solo si necesitas evidencia concreta
La copia C:\Users\OswyDesktop.0\.claude\plans\piped-stirring-horizon.md es histórica: no la copies sobre el plan vigente.

Sigue el «Kickoff autónomo» del plan. Estado git actual: main con plan/PLAN-ola-2-propuesta.md, plan/PROGRESS.md y plan/DECISIONES.md modificados y plan/REVISION-v2-2026-09-16.md sin trackear; consérvalos y regístralos en un commit local propio de docs en main ANTES de crear la rama v2 (Kickoff paso 2). Sin push. El worktree tarjetica-ola-1 (feat/mejora-ola-1, ya fusionada) no se borra sin mi OK.

G1 ya está decidido por mí (2026-09-16): opción A, Google más código de recuperación que guarda el dueño; conserva P1. Ya está en plan/DECISIONES.md; refléjalo en el PRP y en C1 y no lo vuelvas a preguntar. No reabras P1–P12.

Ruteo: tú diriges en Opus.H y eres el único escritor de PROGRESS, DECISIONES y el PRP. Workers según OPS y el costo/riesgo de cada unidad: Sonnet para implementación acotada, Haiku para conteos y lentes cerrados, Opus.H (o Sol.H por Codex si el preflight lo habilita, sin pasar de 2 frontier concurrentes contando tú) para contratos, cripto y migraciones. Nunca Fable: ni director ni worker (excluido de seguridad/cripto por catálogo). Atacante adversarial en Sonnet con lente escrito sobre C0 y C1 antes de construir encima; verificador-qa Sonnet antes de integrar cada unidad con comportamiento. Los workers no cargan _JOS, secretos ni corpus privado, y no crean workers. Preflight de disponibilidad antes de cada despacho.

Aislamiento: construye la app v2 en la rama v2 dentro de un worktree nuevo, nunca en el checkout de main (sirve producción local en el puerto 3988). Cada worker paralelo con su propio worktree y puerto; no compartas lockfile, esquema ni puertos. U0 y U4a viven en main como excepción de infraestructura. U0 limpia el árbol de trabajo; no reescribas historial ni hagas force-push.

Seguridad: no leas ni escribas .env, .env.local ni ningún archivo de secretos (existe tarjetica/.env.local; ignóralo). No corras vercel env pull/ls, neon CLI ni ningún comando que lea o escriba variables de entorno o secretos de GitHub: eso es R1 y lo hago yo en mi editor/panel. Sin R1, las unidades de base de datos se prueban contra Postgres local o embebido, o quedan marcadas pendientes; nunca contra una cadena de conexión que aparezca en el entorno. No pidas secretos por chat. No relajes CSP, auth, cifrado ni criterios de aceptación para conseguir verde.

Autorizaciones: no publiques, ni hagas push, deploy, PR, fusión de v2 en main, gasto ni activación de pago. No lances L1 (investigación legal) sin mi OK explícito de G2 con su estimación registrada. Respeta modularidad por feature, contratos API versionados y documentados, y consumo por agentes (V0 entrega docs/api-v2 y cliente de aceptación sin UI).

Agent-ready (decidido, sin unidad nueva): en C0 fija como contrato de UI la convención accesible que todo worker de UI cumple: HTML nativo (button, a, form, input con label asociado), aria-label en botones de solo ícono, landmarks (header, nav, main, footer) y data-testid estables; es lo que hace corto el árbol de accesibilidad que usan agent-browser y Playwright MCP. En V0 corre el escáner is-agentic con versión fijada y vetada (cooldown de 3 días, nunca @latest) contra el preview de v2 si G3 autorizó URL pública, o una auditoría axe local si no, y registra el puntaje en PROGRESS. Aplica solo a la superficie pública (landing, editor, docs/api-v2); la tarjeta cifrada del receptor sigue bloqueada a crawlers por P1. Detalle: regla era-agentica de OPS, sección "El agente es un usuario".

Documentación SDD (decidido): en R2 promueve plan/PRP-TD-002-cuentas-y-foto-borrador.md a PRP vivo de v2: quita "borrador", escribe criterios de aceptación EARS por unidad y enlaza cada decisión a DECISIONES.md (P1–P12, G1 = A). Ese PRP, PROGRESS y DECISIONES los escribes solo tú, al integrar cada unidad, en el mismo commit; nunca un worker. Cada feature nueva deja un README corto de "cómo funciona y por qué" dentro de su carpeta. V0 actualiza README.md y _PROYECTO.md. Un agente futuro debe poder leer plan/ y entender qué se decidió, por qué, qué cambió y cómo funciona, sin abrir el chat.

Alcance de esta sesión: corre hasta el primer bloqueo real (gate humano que frena todo lo restante, o segunda falla sobre el mismo bloqueo tras reducirlo), continuando unidades independientes mientras existan. Una unidad verificable por commit local. Cierra con PROGRESS actualizado (unidades hechas, comandos y resultados, commits, gates abiertos con opciones, cambios ajenos, siguiente acción) y mem_session_summary en Engram. Si se agota el contexto, deja ese estado autosuficiente; no replanifiques el alcance.
```

**Primera acción:** comprobar Git y preservar cambios locales. Al preparar este handoff había documentación sin commit: este plan, PROGRESS, DECISIONES y REVISION-v2-2026-09-16.md. Registrar ese paquete en un commit propio de docs antes de cambiar de rama; no descartarlo ni tratarlo como implementación completada. La ausencia inicial de `v2` es normal.

**Pasos humanos al llegar a su dependencia:** crear/configurar Neon y OAuth (R1); escribir secretos directamente en editor/panel; autorizar costo legal (G2); autorizar publicación del monitor/previews (G3); pruebas físicas y gate final (F0). G1 ya está elegido. Preparar todo lo revisable primero y continuar trabajo independiente mientras se espera.

## Objetivo, decisiones cerradas y límites

Explorar v2 con enlaces cortos editables/revocables, cuentas, varias tarjetas, fotos cifradas, miniatura pública opcional, reclamo de terceros y métricas agregadas. `main` conserva la aplicación v1. Fusionar, dejar en standby o descartar se decide al final; no volver a consultar P1–P12 por cada unidad.

| Decisión | Contrato vigente |
|---|---|
| P1 | Foto y logo cifrados en cliente. Clave de lectura en fragmento; el servidor no guarda una copia que pueda descifrar con sus propios secretos. Miniatura P2 es copia pública separada. |
| P2 | Miniatura con foto seleccionada por defecto, apagable. Vista previa y aviso antes de PUBLICAR; seleccionar foto no publica por sí solo. `next/og` se permite solo para esa imagen en v2; JPEG sigue local. |
| P3 | Principal `/c/<id>#<clave>` junto a respaldo `/t#<payload>`. Respaldo fijo sin foto/logo: no se actualiza ni revoca. Ofrecer regenerarlo tras editar. |
| P4 | Google como cuenta. Identidad estable por `sub`, correo tratado como dato personal. Recuperación de claves en otro dispositivo se concreta en G1; OAuth solo no la resuelve. |
| P5, P5b, P5c | Solo admin ve aperturas y acciones (Agendar, Cuéntame, WhatsApp, llamar, correo, guardar contacto), por día/acción/canal. Denominador por botón visible; aviso de insuficiencia hasta 1.000 aperturas de ESE botón. Eventos, no personas únicas/ventas; umbral no acredita causalidad ni potencia por sí solo. Agregados sin id de tarjeta/visitante. |
| P6 | Varias tarjetas por cuenta; lista, edición y borrado independientes. |
| P7 | Tarjeta de tercero pendiente cifrada, correo Google protegido como huella definida en C0, reclamo por QR/Compartir existente y caducidad a siete días con purga. Sin integración WhatsApp. Titular acepta en su dispositivo antes de publicación/miniatura. |
| P8 | v1 conserva frase de privacidad; v2 texto propio consistente con cuentas, miniaturas y retención. |
| P9 | Solo datos inventados hasta cierre legal y autorización de apertura a terceros. Agentes investigan y enfocan la revisión profesional; no la reemplazan. |
| P10 | Apple/Google Wallet al backlog, fuera de v2. |
| P11 | GitHub Actions en origen cada seis horas; debe residir en rama predeterminada. Su apagado tras 60 días sin actividad del repo exige protocolo y no acredita ausencia de usuarios. |
| P12 | Dominio/fork del socio fuera de implementación. Entregar traspaso para propuesta `zelandia.io/microapps/personalcard`; administrador del despliegue productivo habilita al dueño para ver sus métricas. |

**Invariantes:** `codec.ts`, diccionario y lectura de formatos existentes congelados; `/t` sin eventos; QR vCard, JPEG y VCF locales; imágenes fuera del payload largo y QR vCard. Un QR local que contiene `/c` sigue dependiendo de DB. Caída DB y ausencia total de Internet son casos distintos; PWA fuera de alcance.

Conservar CSP restrictiva y no-referrer, servir recursos alojados por origen propio, sin analítica externa. Probar Google mediante redirección compatible antes de afirmar que cualquier SDK/widget sirve sin cambiar CSP.

**Ramas/permisos:** excepciones de implementación a `main`: U0 y U4a (monitor/CI, sin cambiar runtime v1). Documentación de planificación también puede vivir allí. U4a se prepara localmente; push/activación requieren G3. No cambiar rama predeterminada a `v2`. App/migraciones/copy v2 solo a `v2`; Production sin conexión DB y Preview con conexión Neon `pruebas` limitada a esa rama.

## Gates concretos

| Gate | Condición de cierre | Trabajo independiente |
|---|---|---|
| G1 | Dueño elige recuperación; C1 documenta y prueba compatibilidad con P1/P4 antes de U2. | U0, R2, C0, monitor y legal autorizado. |
| G2 | OK al costo del bloque legal y cierre profesional antes de terceros. Estimado antiguo 1–1,6 millones de tokens no es medición ni autorización. Proponer lotes por entregable. | Construcción sintética. |
| G3 | Config externa/secretos, push/preview, activación y alertas, pruebas físicas, apertura/fusión. Preparar acción concreta; respetar autorización ya otorgada sin repetir preguntas. | Código/pruebas locales independientes; no declarar un mock como prueba remota. |
| G4 | Dos intentos fallidos, supuesto roto o decisión nueva: clasificar, evidenciar y replantear. | Unidades sin esa dependencia. |

Pregunta G1: «Google identifica tu cuenta, pero no recupera la llave que cifra tus tarjetas. ¿Cómo quieres abrirlas si pierdes tu celular?»

- **A, recomendada para conservar P1:** Google más código/clave de recuperación que guardas. Permite recuperar sin que el servidor lea; perder también el código y todos los dispositivos hace los datos irrecuperables.
- **B:** autorizar cada dispositivo desde uno ya habilitado. Sin código que guardar, pero perder todos los dispositivos pierde el acceso cifrado.
- **C:** recuperación asistida por servidor. Menos pasos, pero cambia la garantía de que el operador no puede descifrar; actualizar P1, contratos y legal antes de implementarla.

A puede añadir B como comodidad si se justifica. No derivar claves de correo, `sub` ni tokens Google. No prometer recuperación solo con Google mientras P1 siga intacta.

## Contratos C0/C1

Salida en `plan/CONTRATOS-v2.md`. C0 cierra límites, interfaces y estados dejando G1 explícito; C1 cierra criptografía/recuperación y UX. U2 depende de ambos. Un implementador independiente debe poder usarlos sin inventar decisiones.

1. **Módulos.** Reusar `tarjeta/` para modelo/editor/exportación; `enlace-corto/` para publicación/resolución; `cuentas/` para identidad; `medios/` para recursos; `reclamos/` para transferencia; `metricas/` para eventos/admin. Ajustar nombres solo con responsabilidades/dependencias documentadas. Interfaces mínimas; ninguna feature toca tablas de otra. App única, no microservicios por defecto. Rutas Next como adaptadores delgados; separar y marcar código server-only.
2. **Uso por agentes.** Lógica de negocio independiente de UI/transporte. API versionada y documentada con OpenAPI o equivalente: esquemas, errores estables, permisos, paginación, idempotencia y límites. Acceso programático limitado/revocable para cliente independiente, sin confundir cookie web con autorización universal. Probar ciclo sin clics. CLI/MCP como adaptadores posteriores según caso real, reutilizando servicios; no construir los tres por obligación. Documentación descubrible del producto sin indexar tarjetas/reclamos/admin.
3. **Permisos.** URL de lectura no permite editar/revocar. Propiedad por principal estable; autorización por objeto, credencial de gestión separada de clave repartida. Por defecto mutaciones remotas con cuenta; principal simulado solo en pruebas locales. B no muta tarjeta/imagen de A. Especificar sesiones, CSRF, validación OAuth, expiración y revocación.
4. **Criptografía.** Envelope/algoritmo/parámetros versionados, cifrado autenticado, claves aleatorias, IV nuevo por cifrado bajo misma clave, AAD vinculado a tipo/id/versión, envoltura y recuperación según G1. Vectores conocidos, alteración/intercambio y pérdida/recuperación, además de pruebas de fuga. Clave fuera de body/query/headers/logs, `state`, `returnTo` y callbacks OAuth. Cliente independiente conserva cifrado local; no mandar claves a un MCP remoto por comodidad. Definir modelo de amenaza: no prometer resistencia a JavaScript malicioso servido por el propio origen.
5. **Estados.** Separar tarjeta, publicación, medios y reclamo, con dueños y transiciones. Versiones para conflictos, creación idempotente, publicación/borrado coherentes, revocación terminal sin reutilizar id ni resucitar por petición tardía. Errores legibles: inexistente/revocado, clave inválida/incompleta, indisponibilidad temporal. No revelar existencia de pendientes a destinatario incorrecto.
6. **Local.** Borrador anónimo separado de cuenta/tarjeta; migración ofrecida una vez, imagen/titularidad asociadas a tarjeta. Invalidar respuestas al cambiar sesión. Política de logout, pestañas, cuota local y conflictos local/remoto. Editor abre durante caída con aviso de cambios solo locales; un navegador nuevo sin datos no puede recuperarlos con DB caída.
7. **Medios/recursos.** Elegir almacén antes de U15 y presupuestar original, logo y miniatura. Limitar bytes/dimensiones, objetos/cuenta, frecuencia y presupuesto global; reserva para mantenimiento/rechazo antes de saturar. Aplicar cuotas al ciphertext; tipos seguros, nosniff, miniaturas rasterizadas y ningún proxy de URL arbitraria. Limpiar huérfanos ante aborto/fallo. Origen propio no sustituye validación. Limitar también lecturas fallidas/eventos que mantienen compute despierto.
8. **Reclamos.** Pendiente no publicable; huella contra diccionario offline (por ejemplo HMAC con secreto separado), normalización/rotación, sin llamarla anónima. Identidad Google y correo verificado. Reclamo único/atómico; vencimiento a siete días comprobado también al leer/mutar, con reloj servidor. Purga explícita con reintentos/alarma, objetivo inicial horario y SLA efectivo validado. Cron caído no extiende reclamabilidad; DB caída no permite fingir purga. Creador pierde permisos futuros pero pudo guardar copias. Publicación final tras aceptar; si rotar rompe enlaces ya publicados, declararlo.
9. **Borrado.** Cuenta elimina tarjetas/enlaces cortos/medios/miniaturas/reclamos; tarjeta no elimina hermanas. Definir cache propio/CDN, backups/retención y restauración sin resucitar retirados. Estado visible/reintentos, sin éxito falso con DB suspendida. `/t`, exportaciones y cachés externas no son revocables desde aquí. Cliente que ya leyó puede conservar copia. L1 contrasta plazos y operación.
10. **Métricas.** Catálogo cerrado acción/canal sin parámetros libres ni id; definir canal sin rastrear visitante. Transporte propio sin cuerpo y sin credenciales explícitamente; sendBeacon puede adjuntar cookies. Sin persistir/correlacionar IP/dispositivo/sesión/tarjeta en métricas; revisar logs de app/infra. Recibir IP de red no equivale a guardarla. Especificar visibilidad, recarga/doble render/reintentos y clics repetidos; eventos no acreditan personas ni mensajes/citas efectivas. Antiabuso sin convertir contador en seguimiento.
11. **Guardrails.** Extender noindex/cabeceras a `/c`, cuentas, reclamos/admin/medios según contrato. Miniatura pública es excepción de contenido consciente, no de claves o tarjeta completa. Sin originales privados en HTML/RSC/metadata. Suite separa invariantes funcionales v1 de copy v2; no exigir en v2 la frase falsa de cero servidor. Servidor/build de pruebas fresco, no reutilizado de otra sesión.

Una decisión técnica reversible dentro de estos límites la resuelve el director. Solo cambios reales de producto/permisos vuelven al dueño; no abrir un gate por cada firma de función.

## Ola 2 · Tabla única de ejecución

Las fases originales R/A/B/C/D/E/M/L comparten un grafo para validar dependencias cruzadas. Se conservan U0–U19; U4 se divide en preparación/activación. Rutas de Escribe relativas al repo. PROGRESS y el registro de decisiones son excepción transversal: solo los integra el director, nunca un worker. No registrar secretos ni identidades de terceros en la documentación pública.

| Unidad | Qué | Dificultad | Ejecutar con | Por qué | Depende de | Escribe | Verifica | Si falla |
|---|---|---|---|---|---|---|---|---|
| U0 | Higiene de identidad real detectada en main; conservar historia | baja | Sonnet low | Cambio acotado | - | plan/DECISIONES.md, scripts/verificar-higiene.mjs, .github/workflows/higiene.yml | SCRIPT: ¿desaparece identidad real sin borrar fixtures ficticios ni reintroducir el nombre en CI público/logs? | GATE G4 |
| R1 | Dueño prepara Neon pruebas, conexión Preview, OAuth y secretos por nombre | humana | Dueño | Config externa | - | - | SCRIPT: ¿config existe sin imprimir valores? Relato no sustituye verificación | GATE G3 |
| R2 | Baseline v1, preservar/registrar documentos y U0, crear/reusar v2 aislada | baja | Sonnet low | Proteger estado inicial | U0 | - | SCRIPT: ¿Git identificado y baseline con build nuevo, tipos, lint, unitarios, cabeceras/E2E registrado? | GATE G4 |
| C0 | Contratos modulares/API, permisos, estados, local, límites y pruebas; G1 pendiente explícito | alta | Opus high o Sol high | Evitar rediseño | R2 | plan/CONTRATOS-v2.md | JUICIO: ¿otro implementador puede cumplir los once contratos sin inventar dueño/permisos/transportes? | GATE G4 |
| C1 | Cerrar G1 y contrato criptográfico/recuperación | alta | Opus high o Sol high | Privacidad y acceso | C0 | plan/CONTRATOS-v2.md | JUICIO: ¿elección del dueño y escenario de segundo dispositivo cumplen P1/P4 sin derivar secretos de Google? | GATE G1 |
| U4a | A: preparar monitor en main, sin activación | media | Sonnet medium | Cron exige rama default | C0 | .github/workflows/neon-cuota.yml, scripts/neon-cuota.mjs, scripts/neon-cuota.test.mjs, plan/MONITOR-v2.md | SCRIPT: ¿fixtures cubren umbrales/periodos/egreso/error/403/campo ausente/reposo sin inventar cero? | REINTENTO |
| L1 | L: investigación legal y textos por lotes autorizados | alta | Director actual; 4 lentes Sonnet medium y 2 Haiku acotados | Fuentes y promesas | C0 | plan/LEGAL-v2.md | JUICIO: ¿diez preguntas con fuentes primarias, auditoría de citas/aplicabilidad y pendientes profesionales explícitos? | GATE G2 |
| R3 | Aislamiento Production/Preview y protección de v2 publicada con autorización | baja | Sonnet low | Acceso real | R1, R2 | - | SCRIPT: ¿Production sin DB, Preview solo pruebas y petición no autenticada bloqueada? | GATE G3 |
| U1 | A: medir despertar real en proyecto existente a 0,25 CU | media | Sonnet medium | Costo real | R3 | plan/CONSUMO-v2.md | SCRIPT: ¿consumo/periodo medidos contra 0,0208 CU-h mínimos, contando todas las ramas y sin divulgar IDs? | GATE G3 |
| U2 | A: esquema/migraciones con dueños, versiones, estados y referencias | alta | Opus high o Sol high | Contratos persistentes | C1 | src/features/enlace-corto/servidor/, src/features/cuentas/servidor/, src/features/medios/servidor/, src/features/reclamos/servidor/, scripts/migrar-v2.mjs, scripts/pruebas-db-v2.mjs, package.json, pnpm-lock.yaml | SCRIPT: ¿dos bases vacías sintéticas alcanzan mismo esquema con un comando y reejecución segura, sin copiar datos productivos? | REINTENTO |
| U3 | A: DB server-only con timeout/apagado y arranque local | alta | Opus high o Sol high | Disponibilidad | U2 | src/features/enlace-corto/servidor/, src/features/tarjeta/almacenamiento/, src/features/tarjeta/formulario/, e2e/v2-disponibilidad.spec.ts | SCRIPT: ¿sin variable o DB lenta/caída abre editor local y avisa estado, sin secreto en bundle? | REINTENTO |
| U4b | A: validar API Free y alerta operativa tras autorización | media | Sonnet medium | Probar monitor real | U4a, U3, U1 | plan/MONITOR-v2.md, .github/workflows/neon-cuota.yml, scripts/neon-cuota.mjs, scripts/neon-cuota.test.mjs | SCRIPT: ¿API coincide con consola, schedule corre y fallo controlado avisa al destinatario? | GATE G3 |
| U5 | A: prototipo de transporte de medios por origen propio | media | Sonnet medium | Evitar duplicar U15 | U3 | src/features/medios/, src/app/api/medios/ | SCRIPT: ¿binario sintético con tipo/límites correctos bajo CSP intacta y sin proxy de URL libre? | REINTENTO |
| U6 | B: cripto en cliente y recuperación elegida | alta | Opus high o Sol high | Garantías de claves | U5 | src/features/enlace-corto/cripto/, src/features/cuentas/recuperacion/, e2e/v2-cripto.spec.ts | SCRIPT: ¿vectores, IV nuevo, alteración/intercambio y recuperación independiente cumplen C1 sin fuga? | REINTENTO |
| U11 | C adelantada: Google, sesiones y permisos programáticos | alta | Opus high o Sol high | Autorizar antes de mutar | U6 | src/features/cuentas/, src/app/api/auth/, src/app/cuenta/, package.json, pnpm-lock.yaml, e2e/v2-cuentas.spec.ts | SCRIPT: ¿dos dispositivos acceden según G1 y sesión inválida/OAuth/CSRF se controlan bajo CSP? | REINTENTO |
| U7 | B: API crear/leer/editar/revocar autorizada, versionada y acotada | alta | Opus high o Sol high | Integridad por objeto | U11 | src/features/enlace-corto/, src/app/api/enlaces/, e2e/v2-api.spec.ts | SCRIPT: ¿B/lector no mutan A, repetir no duplica, conflicto se detecta y revocado no revive? Consumidor sin UI verifica contrato | REINTENTO |
| U8 | B: receptor corto y degradación | media | Sonnet medium | Fallos comprensibles | U7 | src/features/enlace-corto/, src/app/c/, e2e/v2-disponibilidad.spec.ts | SCRIPT: ¿clave mala/ausente, revocado y DB caída/lenta tienen estados correctos y /t/exportaciones siguen? | REINTENTO |
| U9 | B: respaldo largo fijo y advertencias | media | Sonnet medium | Promesa honesta | U8 | src/features/tarjeta/enlace/generar-enlace.tsx, messages/, e2e/v2-respaldo.spec.ts | SCRIPT: ¿se entrega respaldo del texto vigente sin imágenes, se advierte permanencia y codec queda intacto? | REINTENTO |
| U12 | C: varias tarjetas y aislamiento local | media | Sonnet medium | Separar sesiones/datos | U9 | src/features/tarjeta/almacenamiento/, src/features/tarjeta/formulario/, src/features/cuentas/, src/app/mis-tarjetas/, e2e/v2-multitarjeta.spec.ts | SCRIPT: ¿A/B y tres tarjetas no mezclan fotos/titularidad, logout descarta respuestas tardías y conflicto conserva cambios? | REINTENTO |
| U15 | D: foto/logo cifrados, cuotas y huérfanos | alta | Opus high o Sol high | Recursos coherentes | U12 | src/features/medios/, src/app/api/medios/, src/features/tarjeta/formulario/, src/features/enlace-corto/, e2e/v2-medios.spec.ts | SCRIPT: ¿solo cliente descifra originales, servidor limita bytes y upload fallido no deja huérfanos? | REINTENTO |
| U16 | D: miniatura pública elegible, aviso previo y retirada | alta | Opus high o Sol high | Exposición deliberada | U15 | src/features/medios/, src/features/enlace-corto/, src/features/tarjeta/formulario/, src/app/c/, src/app/api/medios/, e2e/v2-miniatura.spec.ts | SCRIPT: ¿preview previo local, OG solo autorizado, retirada en origen y cero miniatura en pendientes? | REINTENTO |
| U17 | E: reclamo atómico/único y expiración | alta | Opus high o Sol high | Transferencia correcta | U16 | src/features/reclamos/, src/features/cuentas/, src/app/reclamar/, src/app/api/reclamos/, e2e/v2-reclamos.spec.ts | SCRIPT: ¿identidad incorrecta, replay/doble reclamo, siete días y OAuth con fragmento cumplen contrato? | REINTENTO |
| U17b | E: purga ejecutable, reintentos/alarma y objetivo horario | media | Sonnet medium | Borrado sin visitas | U17, U4a | src/features/reclamos/, src/app/api/mantenimiento/, scripts/purga-v2.mjs, scripts/purga-v2.test.mjs, .github/workflows/purga-v2.yml, plan/PURGA-v2.md | SCRIPT: ¿job purga sin visita, reintenta fallo temporal y avisa retraso? Horario real exige G3 | REINTENTO |
| U13 | C diferida: migración ofrecida de borrador v1 a cuenta/reclamo | alta | Opus high o Sol high | Necesita U17 | U17b | src/features/tarjeta/almacenamiento/, src/features/tarjeta/formulario/, src/features/reclamos/, e2e/v2-migracion-local.spec.ts | SCRIPT: ¿no sube solo, migra una vez, tercero pasa a reclamo y fallo conserva borrador? | REINTENTO |
| U18 | M: eventos por botón/canal sin credenciales | media | Opus high o Sonnet medium | Privacidad y conteo | U13 | src/features/metricas/, src/app/api/e/, src/features/enlace-corto/, e2e/v2-metricas.spec.ts | SCRIPT: ¿con sesión no salen cookies/id/clave, /t sigue mudo y abuso/repetición quedan acotados sin medir personas? | REINTENTO |
| U19 | M: admin privado y razones de eventos | media | Sonnet medium | Interpretación correcta | U18 | src/features/metricas/, src/app/admin/, e2e/v2-admin.spec.ts | SCRIPT: ¿no-admin obtiene 404, dueño no ve contadores y umbral 1.000 se aplica por botón? | REINTENTO |
| U14 | C cierre: borrar tarjeta/cuenta con todas las entidades finales | alta | Opus high o Sol high | Borrado integrado | U19 | src/features/cuentas/, src/features/enlace-corto/, src/features/medios/, src/features/reclamos/, src/features/tarjeta/almacenamiento/, e2e/v2-borrado.spec.ts | SCRIPT: ¿se retira todo lo propio, fallos/reintentos no mienten/resucitan y /t/copias externas quedan advertidas? | REINTENTO |
| U10 | L: copy v2, rutas protegidas y suites por versión | alta | Opus high o Sol high | Promesas y guardrails | U14, L1 | src/features/legal/, messages/, src/app/, src/i18n/mensajes.test.ts, src/shared/seguridad/, src/proxy.ts, scripts/verificar-headers.mjs, e2e/, README.md, package.json | SCRIPT: ¿v2 no afirma cero servidor, main conserva copy y rutas nuevas están protegidas sin debilitar las viejas? | REINTENTO |
| V0 | Integración final, docs API/traspaso y cliente sin UI | alta | Sonnet medium; Sol high si hay evidencia nueva | Cierre observable | U10, U4b | docs/api-v2/, scripts/cliente-aceptacion-v2.mjs, e2e/, plan/ACEPTACION-v2.md, plan/TRASPASO-v2.md, src/app/llms.txt/route.ts | SCRIPT: ¿matriz completa, contrato/documentación coincide, cliente sin clics funciona con permisos y no filtra secretos? | GATE G4 |
| F0 | Dueño decide fusión, standby o descarte y convivencia v1/v2 | humana | Dueño | Producto y producción | V0 | - | JUICIO: ¿evidencia técnica/legal/operacional y física cerrada y opción autorizada expresamente? | GATE G3 |

**U17b:** el disparador horario puede extender la excepción de infraestructura U4a en main, sin código de app v2 dentro de v1. Implementación de purga en v2; mecanismo autenticado y limitado a Preview definido en C0. Monitor sigue cada seis horas aunque purga tenga otro horario. Medir costo de despertares; no exponer mantenimiento anónimo. Cambio incompatible con plan/proveedor → G4. Pruebas remotas pendientes de G3 no se marcan completadas por fixtures.

**Trabajo local y transición operacional:** U2 puede ejecutarse con bases locales sintéticas tras C1; U7 no espera una alerta remota. U1/U4b sí deben cerrarse antes de V0 y de apertura externa. U4b y U17b usan workflows y documentos separados; el director coordina secretos, entornos y operaciones remotas compartidas. V0 prepara y prueba el runbook de monitor/purga por entorno: destino, autenticación, responsable, workflow deshabilitado y reactivación. Si F0 autoriza producción o fork, ejecutar allí la activación autorizada y un fallo controlado con entrega de alerta antes de habilitar reclamos a personas reales. Mientras siga exploratoria, Production conserva cero DB. No considerar completada una transición a producción por haber probado Preview.

**Integración:** documentos/U0 en main → R2 crea v2. U4a/U4b y disparador U17b a main como infraestructura y luego hacia v2, nunca app v2 hacia main antes de F0. En v2, seguir grafo; legal es hoja independiente. Actualizar/rebasar contra destino vigente antes de integrar, resolver conflictos y verificar. Un escritor por checkout/worktree, lockfile/migraciones/DB/puertos/contratos en serie. El director amplía una frontera por escrito antes de que un worker toque otra ruta. Mantener cola de commits, destino, riesgo, evidencia y permiso pendiente en PROGRESS.

## Verificación y operación

La aceptación se ejecuta sobre build de producción y un servidor/puerto propios. Consultar scripts vigentes en package.json antes de fijar comandos. Registrar comando, revisión Git, resultado y límites; no presentar una fixture como prueba remota. Mantener una línea base de v1 y separar assertions de copy por versión.

| Escenario | Evidencia mínima |
|---|---|
| main / v1 | Build, tipos, lint, pruebas aplicables, receptor, exportaciones y cabeceras conservados tras U0/infra |
| v2 sin configuración | Arranca y conserva edición local, /t y exportación; no expone secretos ni inventa éxito de persistencia |
| v2 configurada | Dos cuentas y dos dispositivos sintéticos; permisos por objeto, recuperación elegida, varias tarjetas, medios y reclamos |
| Falla y concurrencia | DB caída/lenta/suspendida, cuota llena, doble petición/reclamo, conflicto de versión, logout con respuesta pendiente y reintento de borrado |
| Privacidad | Inspección de red/logs/almacenamiento con sesión activa: ninguna clave de fragmento o texto descifrado al servidor; métricas sin credenciales |
| API utilizable por agentes | Contrato documentado y consumidor sin UI que crea, lee, edita y revoca con identidad, permisos, límites y errores verificables; cripto local |
| Experiencia real | Recorrido visual y accesibilidad; WhatsApp/OG y QR físicos en iOS/Android cuando exista Preview autorizado; pendientes explícitos hasta medir |

**Neon Free y monitor.** No implementar contra `/consumption_history/v2/projects`: la referencia oficial excluye Free. Evaluar datos de proyecto/rama disponibles para el plan contratado y cotejar campos, unidades y período con consola antes de afirmar cobertura. Si no existe medición completa, documentar la brecha y resolverla en G4; nunca mostrar cero como sustituto de un dato ausente. `idle` significa inactividad, no agotamiento de cuota. Separar CU-h, almacenamiento y transferencia. El cálculo 0,25 CU × 5/60 h = 0,0208 CU-h solo estima una cola mínima de inactividad; no mide capacidad por visita. Incluir consultas, purga, monitor y todas las ramas al estimar consumo. Verificar límites vigentes al ejecutar y no activar pago/upgrade automáticamente.

GitHub `schedule` opera desde la rama por defecto: U4a y el disparador de U17b son excepciones de infraestructura en main. `workflow_dispatch` también debe estar disponible allí. Monitor cada seis horas; purga con objetivo horario, costo medido y alarma de retraso. Definir destinatario y comprobar un fallo controlado: la notificación no se presume entregada al dueño por existir un workflow. Sin autorización de push/secretos/Preview, preparar y probar localmente y dejar la verificación remota pendiente en PROGRESS. No desactivar protección de todo el proyecto Vercel para una prueba OG; usar un alcance sintético aislado autorizado.

Fuentes técnicas verificadas durante la revisión; revalidar disponibilidad al implementar: [Neon consumo por proyecto](https://api-docs.neon.tech/reference/getconsumptionhistoryperprojectv2), [detalle de proyecto](https://api-docs.neon.tech/reference/getproject), [planes Neon](https://neon.com/docs/introduction/plans), [GitHub eventos de workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule), [notificaciones de Actions](https://docs.github.com/en/actions/concepts/workflows-and-actions/notifications-for-workflow-runs), [Google OIDC](https://developers.google.com/identity/openid-connect/reference), [Beacon y credenciales](https://www.w3.org/TR/beacon/#processing-model).

**L1: revisión legal.** Antes de datos reales, resolver con evidencia vigente: (1) tratamiento de cifrado y metadatos; (2) responsables/encargados; (3) aplicación de RNBD y sus umbrales; (4) promesas distintas de v1/v2; (5) transferencias internacionales; (6) datos de terceros y reclamo; (7) miniatura pública, consentimiento y retirada; (8) consultas/reclamos y plazos; (9) menores/datos sensibles; (10) logs técnicos de visitantes. Es investigación preparatoria, no dictamen profesional. La estimación histórica de 1–1,6 millones de tokens no fue medida ni autorizada como gasto.

Conservar las siete funciones de revisión legal como asignaciones sucesivas: dirección/síntesis, cuatro análisis especializados y dos verificaciones de citas. Aplicar ruteo OPS vigente y preflight; como máximo tres workers y dos frontier contando al director. No lanzar siete agentes simultáneos ni un director hijo que cree nietos. El director actual integra la revisión; el cierre profesional y el presupuesto que corresponda siguen en G2. No bloquear el trabajo técnico con datos sintéticos por una instrucción histórica que prohibía toda migración antes del dictamen.

**P12: traspaso de dominio.** Producir una nota de migración, sin implementarla: inventariar basePath/origen, URLs absolutas, OG, robots, CSP, Google OAuth, cookies, API y enlaces emitidos. Evaluar convivencia/redirección manteniendo fragmentos y QR ya distribuidos. No prometer que cambiar dominio acorta todos los enlaces: depende del prefijo completo elegido. No hacer un spike de dominio en esta ola.

## Kickoff autónomo

1. Leer bootstrap OPS y configuración del proyecto; recuperar Engram `mem_context` para `ops`. Este plan gobierna v2. PROGRESS contiene estado actual e historia: las entradas antiguas no reabren decisiones superadas. Consultar la revisión solo para ampliar evidencia concreta.
2. Inspeccionar estado Git, rama, remotos y worktrees sin descartar cambios ajenos. Conservar los documentos de esta consolidación y registrarlos por separado antes de cambiar de rama. Si v2 no existe, crearla en R2 desde main con U0/documentos integrados; no sustituirla por el formato v2 del codec existente.
3. Validar el grafo antes de despachar con `node C:\OPS\.claude\scripts\validar-grafo-olas.mjs C:\OPS\_VelOS\proyectos\tarjetica\plan\PLAN-ola-2-propuesta.md --ola 2`. Corregir errores. Una capa paralela no autoriza compartir checkout, archivos, lockfile, esquema DB o puertos.
4. Solicitar la elección G1 pronto, explicando sus consecuencias y la recomendación. Mientras llega, avanzar U0, R1/R2, C0 y preparación de monitor/legal según permisos. No decidir silenciosamente una recuperación que altere P1. Un prototipo con identidad simulada puede avanzar sin convertirse en persistencia final.
5. Antes de cada despacho/reanudación, comprobar disponibilidad con el preflight OPS. Director conserva contratos e integración; worker recibe unidad, entradas públicas mínimas, frontera, aceptación y prohibición de crear workers. No cargar `_JOS`, secretos o corpus privado en workers. Un solo escritor de PROGRESS/decisiones: el director.
6. Ejecutar una unidad verificable por commit local, con modelo proporcional. Usar scripts deterministas para mecánica; Sonnet para implementación acotada y Opus high o Sol high para contratos/riesgo. Revisión independiente centrada en seguridad/contratos o evidencia nueva, sin reauditar toda la base en cada cambio. Aplicar el límite operativo de gasto vigente de OPS; si no existe un presupuesto cuantificado autorizado, no iniciar la auditoría legal masiva y registrar antes su estimación en G2.
7. Integrar siguiendo dependencias y fronteras. Revisar diff, pruebas apropiadas y `git diff --check`. Tras dos intentos sobre el mismo bloqueo, reducir el problema y escalar G4 con evidencia; continuar unidades independientes. No relajar CSP, auth, cifrado o aceptación para conseguir verde.
8. Mantener autorización separada del estado técnico. Preparar cambios locales y evidencia; no efectuar push, despliegue, gasto, publicación ni fusión de v2 en main sin autorización aplicable. No pedir secretos en chat: indicar la configuración humana segura necesaria. Si una autorización ya existe explícitamente para la acción, respetarla sin repetir preguntas.
9. Cerrar cada checkpoint con unidades hechas, comandos/resultados, archivos/commits, gates abiertos, cambios ajenos y siguiente unidad. Las pruebas físicas o remotas no ejecutadas permanecen pendientes. Si se agota contexto, entregar este estado autosuficiente para reanudar; no volver a planificar el alcance.
10. En V0/F0 presentar evidencia técnica, operacional y legal y las opciones de fusión/standby/descarte. El dueño decide producción y convivencia. Este documento autoriza preparar la ejecución; no declara la v2 implementada ni publicada.

## Correcciones integradas y trazabilidad

Revisión base: [REVISION-v2-2026-09-16.md](./REVISION-v2-2026-09-16.md), lectura completa del plan original y debate con Sol high. Se conservaron P1–P12; se hicieron explícitos contratos, dependencias y excepciones de infraestructura.

| Riesgo discutido | Resolución en este plan |
|---|---|
| Google no recupera por sí solo claves cliente | G1/C1 antes de persistencia final; no confundir autenticación con descifrado |
| Edición/revocación o automatización sin permisos por objeto | C0, U11 antes de U7 y aceptación con consumidor sin UI |
| Monitor en rama no programable o API no disponible en Free | U4a en main, U4b medido y fuentes/limitaciones explícitas |
| Respaldo largo confundido con enlace revocable | P3/U9: instantánea permanente sin imágenes; advertencia y codec preservados |
| Reclamo sin purga o promesa imposible de retirar copias | U17/U17b, TTL lógico y eliminación programada; límites de copias ya entregadas |
| Borrado antes de terminar medios/reclamos | U14 después de entidades finales; reintentos, cachés y restauración |
| Cuota agotada, abuso y estado local mezclado | Límites previos a persistencia, escenarios de falla y aislamiento por cuenta/tarjeta |
| Métricas identificables o conclusiones estadísticas excesivas | Credenciales omitidas, eventos no personas y umbral editorial sin inferencia causal |
| Rutas nuevas fuera de cabeceras y pruebas con copy v1 | U10/V0 extienden guardrails y separan assertions por versión |
| Feature monolítica sin consumo programático | Módulos y servicios con contratos; API documentada/ejercitada; CLI/MCP como adaptadores futuros |

La versión previa sigue accesible en Git. El archivo de planes de Claude se conserva como referencia histórica y remite aquí. Estado al consolidar: planificación terminada; U0 y v2 todavía sin ejecutar. G1 y verificaciones externas pendientes no se presentan como decisiones o pruebas cerradas.
