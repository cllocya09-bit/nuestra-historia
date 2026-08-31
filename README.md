# 🌟 Nuestra Historia — Experiencia Web Cinematográfica y Emocional

Una experiencia web interactiva, moderna, cinematográfica y reflexiva, diseñada especialmente para ser escaneada mediante código QR desde un teléfono móvil.

---

## 📁 Estructura del Proyecto

```text
/proyecto
│
├── index.html            # Estructura principal de la página
├── style.css             # Estilos cinematográficos, tipografía y animaciones
├── script.js             # Lógica interactiva, datos editables y audio
├── generate_qr.html      # Generador de Código QR en alta definición e imprimible
│
├── /fotos                # Carpeta para tus fotos personales
│   ├── foto_portada.jpg
│   ├── foto01.jpg
│   ├── foto02.jpg
│   ├── ...
│   ├── foto_final01.jpg
│   └── README.txt
│
└── /musica               # Carpeta para la música de fondo
    ├── cancion.mp3
    └── README.txt
```

---

## 📸 1. Instrucciones para Colocar tus Fotografías

1. Guarda tus fotos dentro de la carpeta `public/fotos/` (o `fotos/` en la versión estática).
2. Nómbralas de la siguiente manera:
   - `foto_portada.jpg` ➔ Portada inicial
   - `foto01.jpg`, `foto02.jpg`, `foto03.jpg`, etc. ➔ Galería de recuerdos
   - `foto_final01.jpg`, `foto_final02.jpg`, `foto_final03.jpg` ➔ Últimos recuerdos
3. Puedes usar imágenes en formato `.jpg`, `.png` o `.webp`.
4. *Nota técnica:* Si alguna foto no existe aún, la aplicación mostrará automáticamente una imagen artística de respaldo para que la página nunca se rompa.

---

## ✍️ 2. Instrucciones para Modificar los Textos

Todos los textos y momentos están centralizados para que puedas modificarlos sin tocar el código complejo:

- **En la versión React/Vite:** Abre el archivo `src/data/memoriesData.ts` y modifica los textos entre comillas.
- **En la versión HTML/JS estática:** Abre el archivo `script.js` y edita los arreglos `MEMORIAS`, `LINEA_TIEMPO`, `ULTIMOS_RECUERDOS` y los textos de reflexión.

---

## 🎵 3. Instrucciones para Agregar tu Música de Fondo

1. Coloca tu archivo de audio con el nombre exacto `cancion.mp3` dentro de `public/musica/cancion.mp3` (o `musica/cancion.mp3`).
2. La reproducción se activa mediante el botón **"Comenzar"** o el reproductor flotante en la esquina inferior derecha.
3. Si no agregas un archivo MP3, la página cuenta con un sintetizador de piano ambiental armónico mediante la **Web Audio API** que suena suave y nunca falla.

---

## 📱 4. Código QR para Imprimir

1. Abre en tu navegador el archivo `generate_qr.html` (o usa el botón **"Código QR & Guía"** en la esquina superior derecha de la web).
2. Escribe la URL final donde hayas subido tu página (por ejemplo: `https://nuestra-historia.vercel.app`).
3. Descarga la imagen en resolución ultra HD (**1024x1024 px**) o haz clic en **"Imprimir Tarjeta"** para obtener una tarjeta con diseño elegante y dedicatoria lista para recortar y colocar en un sobre.

---

## 🚀 5. Instrucciones para Publicar Gratis

### Opción A — Vercel (Recomendado y más rápido):
1. Crea una cuenta gratuita en [vercel.com](https://vercel.com).
2. Sube tu código a GitHub o arrastra la carpeta del proyecto a Vercel.
3. Obtendrás un enlace HTTPS gratuito e instantáneo (ej: `https://nuestra-historia.vercel.app`).

### Opción B — Netlify Drop (Sin registrarse / 1 minuto):
1. Entra a [app.netlify.com/drop](https://app.netlify.com/drop).
2. Arrastra la carpeta construida `dist` o tu carpeta con `index.html`.
3. Tu página estará online al instante con su URL lista para el QR.

### Opción C — GitHub Pages:
1. Crea un repositorio en GitHub con los archivos `index.html`, `style.css`, `script.js`, `/fotos` y `/musica`.
2. Ve a **Settings ➔ Pages** en GitHub y activa la rama `main`.

---

## 💻 6. Cómo Probar la Página en tu Computadora

### Método 1 (Proyecto Vite/React):
```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor local
npm run dev
```
Abre en tu navegador `http://localhost:3000`.

### Método 2 (Versión Estática HTML/JS):
Solo abre el archivo `standalone/index.html` haciendo doble clic en él o utilizando la extensión *Live Server* de Visual Studio Code.
