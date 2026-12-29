import io
import sqlite3
import unittest
from catalog import ingest


class CatalogTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        ingest(self.db, io.StringIO("sku,stock\nfilter-7,10\n"))

    def test_upsert(self):
        ingest(self.db, io.StringIO("sku,stock\n FILTER-7 ,0\n"))
        self.assertEqual(self.db.execute("SELECT * FROM parts").fetchall(), [("FILTER-7", 0)])

    def test_rollback(self):
        with self.assertRaises(ValueError):
            ingest(self.db, io.StringIO("sku,stock\nfilter-7,11\nbad,-1\n"))
        self.assertEqual(self.db.execute("SELECT stock FROM parts").fetchone()[0], 10)
