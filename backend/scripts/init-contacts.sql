-- Backup log table for contact form submissions (also created automatically via Sequelize sync)
CREATE TABLE IF NOT EXISTS contacts (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL,
  subject       VARCHAR(300) NOT NULL,
  message       TEXT NOT NULL,
  metadata      JSONB DEFAULT '{}',
  "emailSent"   BOOLEAN DEFAULT false,
  "ipAddress"   VARCHAR(255) DEFAULT '',
  "createdAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  "updatedAt"   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contacts_email ON contacts (email);
CREATE INDEX IF NOT EXISTS idx_contacts_created ON contacts ("createdAt" DESC);
