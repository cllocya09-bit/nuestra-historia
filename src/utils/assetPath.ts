// Convierte una ruta absoluta tipo "/fotos/x.jpg" en una ruta correcta
// sin importar si el sitio se despliega en la raíz del dominio o en una
// subcarpeta (como pasa en GitHub Pages: usuario.github.io/repo/).
export const assetPath = (path: string): string => {
  const base = import.meta.env.BASE_URL || '/';
  const clean = path.replace(/^\//, '');
  return `${base}${clean}`;
};
