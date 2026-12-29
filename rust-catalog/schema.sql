CREATE TABLE IF NOT EXISTS demo_parts (
    sku TEXT PRIMARY KEY,
    stock INTEGER NOT NULL CHECK (stock >= 0)
);

INSERT INTO demo_parts (sku, stock) VALUES ('FILTER-7', 14), ('SEAL-20', 0)
ON CONFLICT DO NOTHING;
