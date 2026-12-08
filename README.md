# Actividad 4.5 — Interfaz con Bootstrap y Animaciones

## Archivos modificados por `ng add @ng-bootstrap/ng-bootstrap`
* `package.json`
* `angular.json`
* `src/styles.css`
* `src/app/app.config.ts`

## Diseño Responsivo (375 px, 768 px y 1280 px)
* **375 px (Móvil):**

<img width="332" height="777" alt="Captura de pantalla 2026-12-07 225958" src="https://github.com/user-attachments/assets/cfc32a36-ea87-488a-94e4-bad973c9ef5d" />

* **768 px (Tablet):**

<img width="692" height="777" alt="Captura de pantalla 2026-12-07 225929" src="https://github.com/user-attachments/assets/b8dd97aa-a02c-471f-a9dc-ec03c5749bbc" />

* **1280 px (Escritorio):**

<img width="1532" height="775" alt="Captura de pantalla 2026-12-07 225904" src="https://github.com/user-attachments/assets/5c2c6d52-7756-4417-89fc-a216640f8c1f" />


## Directivas de `ng-bootstrap` implementadas
| Directiva | Componente donde se usa |
| :--- | :--- |
| `ngbCollapse` | `App` (`app.html`) — Menú hamburguesa responsivo |
| `ngbDropdown` | `App` (`app.html`) — Menú desplegable de usuario con "Cerrar sesión" |
| `NgbModal` | `App` (`app.ts` / `app.html`) — Confirmación al cerrar sesión |
| `ngbPagination` | `Lista` (`lista.html`) — Paginación sincronizada con `queryParams` |

## Animaciones implementadas
| Qué se anima | Técnica usada | Componente |
| :--- | :--- | :--- |
| Entrada escalonada de tarjetas (`:enter` + `stagger`) | `@angular/animations` (`trigger`, `query`, `stagger`) | `Lista` (`lista.animation.ts` / `lista.html`) |
| Salida de elemento al quitar (`:leave`) | `@angular/animations` (`trigger`, `transition(':leave')`) | `Lista` (`lista.ts` / `lista.html`) |
| Menú lateral (`cerrado <=> abierto`) | `@angular/animations` (`state`, `transition`) | `App` (`app.ts` / `app.html`) |
| Transiciones entre rutas | Angular Router `withViewTransitions()` + CSS keyframes | `app.config.ts` / `styles.css` |
| Entrada/salida con CSS nativo | Directivas `animate.enter` / `animate.leave` + `@keyframes` | `Tarjeta` (`tarjeta.html` / `tarjeta.css`) |
| Accesibilidad (`prefers-reduced-motion`) | Media query CSS global | `styles.css` |

## Comparativo: `@angular/animations` vs. CSS nativo (`animate.enter` / `animate.leave`)
* **Líneas de código:** `@angular/animations` requiere importar funciones (`trigger`, `state`, `transition`, `animate`, `style`, `query`, `stagger`) y registrar triggers en el decorador `@Component`; con `animate.enter` / `animate.leave` y keyframes CSS se reduce el código en TypeScript y se concentra en clases y reglas CSS.
* **Facilidad:** CSS nativo es muy directo para animaciones de entrada/salida simples basadas en keyframes, mientras que `@angular/animations` brilla cuando necesitas orquestar estados complejos, `stagger` escalonado o transiciones entre estados con nombre.
* **Rendimiento:** Las animaciones basadas en `transform` y `opacity` corren de forma fluida en el compositor; CSS nativo evita la sobrecarga del motor de animaciones de Angular para casos sencillos, y `prefers-reduced-motion` desactiva ambas cuando el usuario lo solicita.
* **Cuándo usar cada uno:** Usar `@angular/animations` para transiciones con estados explícitos (`cerrado <=> abierto`) o secuencias escalonadas (`stagger`), y usar CSS nativo (`animate.enter` / `animate.leave`) para animaciones ligeras y reutilizables de entrada y salida.
