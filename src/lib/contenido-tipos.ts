export type MarcaPublica = {
  nombre: string;
  slug: string;
  texto: string;
};

export type PublicacionPublica = {
  titulo: string;
  slug: string;
  categoria: "Consejos" | "Jornadas" | "Eventos" | "Club";
  resumen: string;
  cuerpo: string;
  href: string;
};

export type SorteoPublico = {
  titulo: string;
  premio: string;
  hasta: string;
  bases: string;
  ganador: string;
};
