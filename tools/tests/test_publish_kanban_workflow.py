"""Checks for the Kanban workflow's release boundary and dry-run routing."""
from pathlib import Path
import unittest

import yaml


WORKFLOW = Path(__file__).resolve().parents[2] / ".github/workflows/publish-kanban.yml"
TAG = "startsWith(github.ref, 'refs/tags/kanban-v')"
DRY_RUN = "npx --yes npm@11.21.3 stage publish --access public --dry-run"


class PublishKanbanWorkflow(unittest.TestCase):
    def setUp(self):
        self.workflow = yaml.load(WORKFLOW.read_text(encoding="utf-8"), Loader=yaml.BaseLoader)
        self.steps = self.workflow["jobs"]["publish"]["steps"]

    def step(self, name):
        matches = [s for s in self.steps if s.get("name") == name]
        self.assertEqual(len(matches), 1, name)
        return matches[0]

    def test_published_version_skips_only_the_dry_run(self):
        dry = self.step("Dry-run the staged publish")
        self.assertEqual(
            dry["if"],
            "${{ !" + TAG + " && steps.registry.outputs.decision != 'published' }}",
        )
        lookup = self.step("Check published package version")
        self.assertEqual(lookup["id"], "registry")
        self.assertEqual(lookup["if"], "${{ !" + TAG + " }}")
        self.assertEqual(lookup["run"], "node ci/staging-check.mjs")
        self.assertLess(self.steps.index(lookup), self.steps.index(dry))
        for name in ("Run generator test suite", "Verify npm packaging (dry run)",
                     "Packaged CLI runs through npx and prints its result (PP-43)"):
            step = self.step(name)
            self.assertNotIn("if", step)
            self.assertLess(self.steps.index(step), self.steps.index(lookup))

    def test_unpublished_candidate_must_pass_the_pinned_dry_run(self):
        dry = self.step("Dry-run the staged publish")
        self.assertEqual(dry["run"], DRY_RUN)
        self.assertNotIn("continue-on-error", self.workflow["jobs"]["publish"])
        for step in self.steps:
            self.assertNotIn("continue-on-error", step)

    def test_release_stays_tag_only(self):
        self.assertEqual(self.workflow["permissions"], {"contents": "read"})
        self.assertEqual(self.workflow["on"]["push"], {"branches": ["main"], "tags": ["kanban-v*"]})
        verify = self.step("Verify tag matches package version")
        stage = self.step("Stage for publishing (approve with 2FA to release)")
        self.assertEqual(verify["if"], TAG)
        self.assertEqual(stage["if"], TAG)
        self.assertLess(self.steps.index(verify), self.steps.index(stage))
        self.assertIn("npx --yes npm@11.21.3 stage publish --access public 2>&1", stage["run"])
        self.assertEqual(stage["env"]["NODE_AUTH_TOKEN"], "${{ secrets.NPM_TOKEN }}")
        self.assertEqual(WORKFLOW.read_text(encoding="utf-8").count("secrets.NPM_TOKEN"), 1)
