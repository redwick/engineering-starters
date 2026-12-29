"""Import parts into SQLite. A malformed record rolls back the batch."""
import argparse
import csv
import sqlite3


def ingest(db, source):
    rows = csv.DictReader(source)
    if rows.fieldnames != ["sku", "stock"]:
        raise ValueError("Expected columns: sku,stock")
    count = 0
    with db:
        db.execute("""CREATE TABLE IF NOT EXISTS parts (
            sku TEXT PRIMARY KEY, stock INTEGER NOT NULL CHECK(stock >= 0))""")
        for record in rows:
            sku = record["sku"].strip().upper()
            stock = (record["stock"] or "").strip()
            if not sku or not stock.isdecimal() or None in record:
                raise ValueError(f"Bad record on line {rows.line_num}")
            db.execute("""INSERT INTO parts(sku,stock) VALUES(?,?)
                ON CONFLICT(sku) DO UPDATE SET stock=excluded.stock""", (sku, int(stock)))
            count += 1
    return count


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("file")
    parser.add_argument("--db", default="parts.db")
    args = parser.parse_args()
    connection = sqlite3.connect(args.db)
    try:
        with open(args.file, encoding="utf-8-sig", newline="") as src:
            print("Rows imported:", ingest(connection, src))
        for sku, stock in connection.execute("SELECT sku, stock FROM parts ORDER BY sku"):
            print(sku, stock)
    finally:
        connection.close()
