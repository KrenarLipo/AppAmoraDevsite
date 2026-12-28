ALTER TABLE "Client" ADD COLUMN "customDomain" TEXT;
ALTER TABLE "Client" ADD COLUMN "isSample" BOOLEAN NOT NULL DEFAULT false;
CREATE UNIQUE INDEX "Client_customDomain_key" ON "Client"("customDomain");
