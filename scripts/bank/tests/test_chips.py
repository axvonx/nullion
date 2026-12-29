"""scripts/bank/chips.py: chip shape, the answer check, and what ship takes from a sheet. Hermetic: no LLM, no bank."""
import importlib.util
import pathlib
import sys
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "scripts" / "bank"))
spec = importlib.util.spec_from_file_location("chips", ROOT / "scripts/bank/chips.py")
CH = importlib.util.module_from_spec(spec)  # pyright: ignore[reportArgumentType]
spec.loader.exec_module(CH)  # pyright: ignore[reportOptionalMemberAccess]
import bankedit as BE  # noqa: E402  # pyright: ignore[reportMissingImports]

BANK = """# Name a type of lock
id: lock · domain: os-systems · status: approved
> Any locking primitive.

## Off-by-one
- mutex

## Null pointer exception
- spinlock

## Memory leak
- seqlock

## Race condition

## Heisenbug

## Works on my machine

## Bit Flip
- fissile lock

## Inbox
"""


def bank() -> "BE.Bank":
    return BE.Bank(pathlib.Path("bank/os-systems/lock.md"), BANK)


class Chips(unittest.TestCase):
    def test_parse_and_format_round_trip(self):
        c = CH.parse_chips("✓ algorithms count · ✗ Caps Lock · ✗ screen locks")
        self.assertEqual(c, {"in": ["algorithms count"], "out": ["Caps Lock", "screen locks"]})
        self.assertEqual(CH.fmt_chips(c), "✓ algorithms count · ✗ Caps Lock · ✗ screen locks")
        with self.assertRaises(ValueError):
            CH.parse_chips("algorithms count")

    def test_owner_limit_is_four_chips_of_a_few_words(self):  # owner, 2026-12-14: "4 max chips per prompt"
        self.assertEqual(CH.shape_errors({"in": ["a", "b"], "out": ["c", "d"]}), [])
        self.assertTrue(CH.shape_errors({"in": ["a", "b"], "out": ["c", "d", "e"]}))
        self.assertTrue(CH.shape_errors({"in": [], "out": []}))
        self.assertTrue(CH.shape_errors({"in": ["project management boards"], "out": []}))  # 26 characters

    def test_a_check_chip_may_name_a_shallow_answer_but_not_a_deep_one(self):
        self.assertEqual(CH.answer_errors({"in": ["spinlock variants"], "out": []}, bank()), [])
        errs = CH.answer_errors({"in": ["seqlock counts"], "out": []}, bank())
        self.assertEqual(len(errs), 1)
        self.assertIn("seqlock", errs[0])

    def test_a_cross_chip_may_not_rule_out_any_accepted_answer(self):
        errs = CH.answer_errors({"in": [], "out": ["mutex wrappers"]}, bank())
        self.assertEqual(len(errs), 1)
        self.assertIn("rules out mutex", errs[0])

    def test_ship_takes_ticked_items_and_the_owners_chips_and_skips_a_reworded_prompt(self):
        sheet = "\n".join([
            "- [x] **1. Name a type of lock** · `lock` · next played 2027-01-07",
            "  - owner: ✗ Caps Lock",
            "  - chips: ✓ algorithms count · ✗ screen locks",
            "- [ ] **2. Name a filesystem** · `filesystem`",
            "  - chips: ✓ historic ones count",
        ])
        items = CH.parse_sheet(sheet)
        out, skipped = CH.ship_items(items, {"lock": bank()})
        self.assertEqual(out, {"lock": {"in": [], "out": ["Caps Lock"]}})
        self.assertEqual(skipped, [])
        reworded = CH.parse_sheet(sheet.replace("Name a type of lock", "Name a lock"))
        out, skipped = CH.ship_items(reworded, {"lock": bank()})
        self.assertEqual(out, {})
        self.assertIn("reworded", skipped[0])

    def test_ship_keeps_the_chips_of_categories_not_on_the_sheet(self):
        """2026-12-28: ship rewrote the file from one sheet, so archiving a settled sheet would have emptied the game."""
        live = {"a": {"in": [], "out": ["old"]}, "z": {"in": ["kept"], "out": []}}
        got = CH.merged(live, {"a": {"in": [], "out": ["new"]}, "m": {"in": ["added"], "out": []}})
        self.assertEqual(list(got), ["a", "m", "z"])
        self.assertEqual((got["a"]["out"], got["z"]["in"]), (["new"], ["kept"]))

    def test_a_ticked_item_with_a_deep_answer_is_not_shipped(self):
        items = CH.parse_sheet("- [x] **1. Name a type of lock** · `lock`\n  - chips: ✓ seqlock counts")
        out, skipped = CH.ship_items(items, {"lock": bank()})
        self.assertEqual(out, {})
        self.assertIn("seqlock", skipped[0])


if __name__ == "__main__":
    unittest.main()
