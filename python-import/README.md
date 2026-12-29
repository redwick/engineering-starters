# CSV to SQLite

Requires Python 3.10+ and the standard library. Run `python -m unittest -v`, then `python catalog.py parts.csv`. The loader accepts UTF-8 CSV with a header, normalizes part numbers and updates existing rows. Duplicate keys use the last record. Invalid stock rolls back the batch. Supply `--db another.db` to choose a different database.
