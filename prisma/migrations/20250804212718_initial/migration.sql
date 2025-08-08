-- CreateEnum
CREATE TYPE "CanalCompra" AS ENUM ('WHATSAPP', 'SUCURSAL');

-- CreateEnum
CREATE TYPE "TipoProducto" AS ENUM ('PRODUCTO', 'DESCUENTO', 'CUPON');

-- CreateTable
CREATE TABLE "Account" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "providerAccountId" TEXT NOT NULL,
    "refresh_token" TEXT,
    "access_token" TEXT,
    "expires_at" INTEGER,
    "token_type" TEXT,
    "scope" TEXT,
    "id_token" TEXT,
    "session_state" TEXT,

    CONSTRAINT "Account_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL,
    "sessionToken" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Session_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "email" TEXT,
    "emailVerified" TIMESTAMP(3),
    "image" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VerificationToken" (
    "identifier" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "expires" TIMESTAMP(3) NOT NULL
);

-- CreateTable
CREATE TABLE "clientes" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "telefono" TEXT NOT NULL,
    "cedula" TEXT NOT NULL,
    "email" TEXT,
    "fechaCreacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ultimaParticipacion" TIMESTAMP(3),

    CONSTRAINT "clientes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sucursales" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "activa" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "sucursales_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "compras" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "valor" DOUBLE PRECISION NOT NULL,
    "canal" "CanalCompra" NOT NULL,
    "clienteId" TEXT NOT NULL,
    "sucursalId" TEXT,
    "fechaCreacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "verificada" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "compras_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "productos_ruleta" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo" "TipoProducto" NOT NULL,
    "descripcion" TEXT,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "probabilidad" DOUBLE PRECISION NOT NULL DEFAULT 1.0,
    "fechaCreacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "productos_ruleta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "participaciones_ruleta" (
    "id" TEXT NOT NULL,
    "clienteId" TEXT,
    "productoId" TEXT NOT NULL,
    "codigoUsado" TEXT,
    "fechaGanador" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reclamado" BOOLEAN NOT NULL DEFAULT false,
    "fechaReclamo" TIMESTAMP(3),

    CONSTRAINT "participaciones_ruleta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "codigos_compra_validos" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "fechaCreacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "utilizado" BOOLEAN NOT NULL DEFAULT false,
    "fechaUso" TIMESTAMP(3),

    CONSTRAINT "codigos_compra_validos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "codigos_compra_diarios" (
    "id" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "fechaCreacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "creadoPor" TEXT NOT NULL DEFAULT 'admin',

    CONSTRAINT "codigos_compra_diarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "configuracion_sorteo" (
    "id" TEXT NOT NULL,
    "tituloSorteo" TEXT NOT NULL DEFAULT '¡Gran Sorteo Navideño AVICARNES!',
    "fechaValidezSorteo" TIMESTAMP(3) NOT NULL DEFAULT '2024-12-31 23:59:59 +00:00',
    "premioNavidenoTitulo" TEXT NOT NULL DEFAULT 'Cena Navideña Completa',
    "premioNavidenoDesc" TEXT NOT NULL DEFAULT 'El cliente que acumule el mayor número de compras durante todo el año se llevará una cena navideña completa valorada en más de $200',
    "premiosIncluidos" TEXT NOT NULL DEFAULT 'Pavo Navideño Premium,Pernil Especial,Ensalada Premium,Pan de Jamón,Quesos Selectos,Postres Navideños',
    "fechaEntregaPremio" TIMESTAMP(3) NOT NULL DEFAULT '2024-12-23 00:00:00 +00:00',
    "sorteoActivo" BOOLEAN NOT NULL DEFAULT true,
    "fechaActualizacion" TIMESTAMP(3) NOT NULL,
    "actualizadoPor" TEXT NOT NULL DEFAULT 'admin',

    CONSTRAINT "configuracion_sorteo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Account_provider_providerAccountId_key" ON "Account"("provider", "providerAccountId");

-- CreateIndex
CREATE UNIQUE INDEX "Session_sessionToken_key" ON "Session"("sessionToken");

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_token_key" ON "VerificationToken"("token");

-- CreateIndex
CREATE UNIQUE INDEX "VerificationToken_identifier_token_key" ON "VerificationToken"("identifier", "token");

-- CreateIndex
CREATE UNIQUE INDEX "clientes_cedula_key" ON "clientes"("cedula");

-- CreateIndex
CREATE UNIQUE INDEX "compras_codigo_key" ON "compras"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "codigos_compra_validos_codigo_key" ON "codigos_compra_validos"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "codigos_compra_diarios_codigo_key" ON "codigos_compra_diarios"("codigo");

-- AddForeignKey
ALTER TABLE "Account" ADD CONSTRAINT "Account_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Session" ADD CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "compras" ADD CONSTRAINT "compras_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "clientes"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "compras" ADD CONSTRAINT "compras_sucursalId_fkey" FOREIGN KEY ("sucursalId") REFERENCES "sucursales"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "participaciones_ruleta" ADD CONSTRAINT "participaciones_ruleta_clienteId_fkey" FOREIGN KEY ("clienteId") REFERENCES "clientes"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "participaciones_ruleta" ADD CONSTRAINT "participaciones_ruleta_productoId_fkey" FOREIGN KEY ("productoId") REFERENCES "productos_ruleta"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
