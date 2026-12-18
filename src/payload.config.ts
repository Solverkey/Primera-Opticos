import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { es } from "@payloadcms/translations/languages/es";
import path from "path";
import { buildConfig } from "payload";
import { fileURLToPath } from "url";
import sharp from "sharp";

import { Comunidad } from "./collections/Comunidad.ts";
import { Marcas } from "./collections/Marcas.ts";
import { Sorteos } from "./collections/Sorteos.ts";
import { Users } from "./collections/Users.ts";
import { sembrar } from "./lib/sembrar.ts";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Marcas, Comunidad, Sorteos],
  editor: lexicalEditor(),
  i18n: {
    supportedLanguages: { es },
    fallbackLanguage: "es",
  },
  onInit: async (payload) => {
    try {
      await sembrar(payload);
    } catch (error) {
      const message = error instanceof Error ? error.message : "sin detalle";
      payload.logger.error(`No se ha podido sembrar el contenido: ${message}`);
    }
  },
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
    // Esquema propio: no toca auth, storage ni las tablas de public en Supabase.
    schemaName: "payload",
    // En local crea las tablas nuevas. En producción se aplican con migraciones.
    push: process.env.NODE_ENV !== "production",
  }),
  sharp,
});
