"""How Janna shows its work, what it knows about today, and when it looks things up."""
from datetime import datetime
from pathlib import Path
import shutil
import subprocess
import unittest

from janna.core import time_context
from janna.research import should_research

ROOT = Path(__file__).resolve().parents[1]


class CurrentFacts(unittest.TestCase):
    def test_the_model_is_told_the_date_and_not_to_guess(self):
        text = time_context(datetime(2026, 11, 6, 14, 5))
        self.assertIn('Friday, November 6, 2026', text)
        self.assertIn('who holds an office', text)
        self.assertIn('Never present it as current', text)

    def test_every_answer_path_gets_the_date(self):
        core = (ROOT / 'janna' / 'core.py').read_text('utf-8')
        self.assertGreaterEqual(core.count('time_context()'), 2)
        self.assertIn('time_context()', (ROOT / 'janna' / 'server.py').read_text('utf-8'))

    def test_questions_about_now_look_things_up(self):
        for question in ('who is the president', 'whos president rn', 'who is the prime minister of canada', 'who won the game last night', 'any news on the merger'):
            with self.subTest(question):
                self.assertTrue(should_research(question, 'auto'))

    def test_questions_that_need_no_source_do_not_search(self):
        for question in ('what is 2+2', 'what time is it', "what's the date today", '12 * 4'):
            with self.subTest(question):
                self.assertFalse(should_research(question, 'auto'))

    def test_local_coding_stays_local(self):
        self.assertFalse(should_research('fix the current test', 'auto'))


class Activity(unittest.TestCase):
    def setUp(self):
        self.app = (ROOT / 'web' / 'app.js').read_text('utf-8')

    def test_no_raw_reasoning_panel_and_no_timer_line(self):
        # Her order (2026-11-10): no raw model-text panel anywhere.
        # SUPERSEDED 2026-12-01 by her explicit Qwen order ("Yung chain of
        # thoughts ganon sa chat.qwen.ai" + "Oo, Qwen-style (mananatili)"):
        # Janna now HAS a chain — a collapsed "Thinking completed" row that
        # stays above the answer and opens a bottom-sheet step list. What
        # stays banned: a raw reasoning dump, a timer / "Thought for" line,
        # and the old ChatGPT-style activity chain. The steps are the
        # backend's own progress chain (titles only, no invented bodies).
        self.assertNotIn('reasoning-live', self.app)
        self.assertNotIn('Text from the model. This is not the answer.', self.app)
        self.assertNotIn("chain.className='activity-chain'", self.app)
        self.assertNotIn("'Thought for '+fmtDur(", self.app)
        self.assertNotIn('FINISHED_WORDS', self.app)
        self.assertNotIn('finishedStep', self.app)
        self.assertIn('Thinking completed', self.app)
        self.assertIn('openChainSheet', self.app)
        self.assertIn('Planning next moves', self.app)
        self.assertIn('think.el.remove()', self.app)

    def test_internal_noise_is_gone_from_the_feed(self):
        for noise in ('First response received', 'tokens/sec measured', 'Found ${sources.length} reference leads', 'providers unavailable', 'Live steps and verification results', 'Connection lost · reconnecting'):
            self.assertNotIn(noise, self.app)

    def test_first_token_completes_the_chain_row(self):
        # First token still ends the LIVE row — it collapses to the
        # persistent "Thinking completed" row instead of vanishing — and a
        # skipped run stores no chain at all.
        self.assertIn("else if (ev.type === 'first_token') stopThinking();", self.app)
        self.assertIn('Thinking completed', self.app)
        self.assertIn('skipChain', self.app)
        self.assertIn('am.chain', self.app)

    def test_a_routine_resume_is_not_reported_as_an_outage(self):
        node = shutil.which('node')
        if not node:
            self.skipTest('node is not installed')
        done = subprocess.run([node, str(ROOT / 'tests' / 'test_wake_reconnect.cjs')], capture_output=True, text=True, timeout=60)
        self.assertEqual(done.returncode, 0, done.stdout + done.stderr)


if __name__ == '__main__':
    unittest.main()
