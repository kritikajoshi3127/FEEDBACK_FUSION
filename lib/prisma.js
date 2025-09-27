// Lightweight mock Prisma client for front-end-only local runs.
// If a real DATABASE_URL and generated client exist, we attempt to use them.

function createMockModel() {
  return {
    async findUnique() { return null; },
    async findFirst() { return null; },
    async findMany() { return []; },
    async create({ data }) { return { id: String(Date.now()), ...data }; },
    async update({ data, where }) { return { ...data, ...where }; },
    async upsert({ create, update }) { return { id: String(Date.now()), ...(update || create) }; },
    async delete() { return null; },
    async count() { return 0; },
  };
}

function createMockDb() {
  const handler = {
    get(target, prop) {
      if (prop === "$use" || prop === "$connect" || prop === "$disconnect") {
        return async () => {};
      }
      if (!target[prop]) {
        target[prop] = createMockModel();
      }
      return target[prop];
    },
  };
  return new Proxy({}, handler);
}

let dbInstance = null;

try {
  // Use real Prisma client only if env is configured
  const hasUrl = !!process.env.DATABASE_URL;
  if (hasUrl) {
    // Dynamic import to avoid startup crash when client isn't generated
    // eslint-disable-next-line no-new-func
    const dynamicImport = new Function("m", "return import(m)");
    dbInstance = await dynamicImport("@prisma/client").then(({ PrismaClient }) => {
      const client = globalThis.prisma || new PrismaClient();
      if (process.env.NODE_ENV !== "production") {
        globalThis.prisma = client;
      }
      return client;
    }).catch(() => createMockDb());
  } else {
    dbInstance = createMockDb();
  }
} catch (_) {
  dbInstance = createMockDb();
}

export const db = dbInstance;
