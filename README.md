# Catálogo de Personajes - Rick and Morty API

Aplicación web desarrollada en **Angular** como parte de la **Actividad 4.3: Catálogo que consume una API RESTful** (Desarrollo de Software Frontend III), enfocada en el consumo de datos mediante `HttpClient`, el modelado estricto con interfaces TypeScript y la gestión reactiva de estados de carga y error utilizando *Signals*.

---

## API Utilizada

* **Nombre:** The Rick and Morty API
* **URL Base:** `https://rickandmortyapi.com/api`
* **Documentación oficial:** [https://rickandmortyapi.com/documentation](https://rickandmortyapi.com/documentation)

### Endpoints Utilizados

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/character?page={pagina}` | Obtiene el listado paginado de personajes junto con los metadatos de paginación (`info` y `results`). |
| `GET` | `/character/{id}` | Obtiene el detalle de un personaje específico mediante su identificador numérico. |

### Campos Mostrados en la Interfaz

De cada objeto recibido dentro del arreglo `results`, el componente `Tarjeta` extrae y muestra los siguientes campos modelados en la interfaz `Personaje`:

* **`image`**: Fotografía del personaje.
* **`name`**: Nombre completo del personaje.
* **`species`**: Especie a la que pertenece (ej. *Human*, *Alien*).
* **`status`**: Estado vital actual (*Alive*, *Dead* o *unknown*).

---

## Instalación y Ejecución

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/DaVor05/Actividad-4-DSFIII-.git](https://github.com/DaVor05/Actividad-4-DSFIII-.git)
   cd catalogo-api

2. **Instalar las dependencias:**
   ```bash
   npm install

4. **Ejecutar el servidor de desarrollo:**
   ```bash
   ng serve

5. **Estado de Carga:**

<img width="1442" height="734" alt="image" src="https://github.com/user-attachments/assets/74fda8c4-b2ea-4744-8211-8c810ba557f7" />

6. **Abrir el navegador en http://localhost:4200/:**

<img width="1526" height="767" alt="Captura de pantalla 2026-12-03 190405" src="https://github.com/user-attachments/assets/8c3eac00-02f5-4751-b618-0d26fb5eed91" />

7. **Error de Mensaje por URL incorrecto:**

<img width="1535" height="862" alt="Captura de pantalla 2026-12-03 190013" src="https://github.com/user-attachments/assets/c720fb23-2e3f-45d5-87a1-df8cc1efe832" />

6. **Si quiere ver los commits descriptivos, utiliza este comando:**
   ```bash
   git log --oneline
   
<img width="524" height="203" alt="image" src="https://github.com/user-attachments/assets/e5711886-ab06-4536-a3bb-0f97429fe976" />
