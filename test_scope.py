import unittest
from scanner.scope import validate_target

class ScopeTests(unittest.TestCase):
    def test_reject_empty(self):
        with self.assertRaises(ValueError): validate_target("")
    def test_reject_bad_scheme(self):
        with self.assertRaises(ValueError): validate_target("ftp://example.com")
    def test_reject_credentials(self):
        with self.assertRaises(ValueError): validate_target("https://user:pass@example.com")
    def test_reject_query(self):
        with self.assertRaises(ValueError): validate_target("https://example.com/?q=1")

if __name__ == "__main__":
    unittest.main()
