-- Preserve historical migrations. This cast intentionally fails if old provider records exist;
-- existing payment history must be reviewed before migrating a populated database.
ALTER TYPE "PaymentProvider" RENAME TO "PaymentProvider_legacy";
CREATE TYPE "PaymentProvider" AS ENUM ('BANK_TRANSFER');
ALTER TABLE "Payment" ALTER COLUMN "provider" TYPE "PaymentProvider" USING ("provider"::text::"PaymentProvider");
DROP TYPE "PaymentProvider_legacy";
