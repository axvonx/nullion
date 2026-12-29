# Scope: Name a test framework
id: test-framework · by: claude (draft: the owner may veto any line)

A named program or library that defines and runs tests: it finds test cases, runs them, and reports pass or fail. Count a framework by its project name (pytest, Catch2) or by the kind name its docs use (xUnit, KUnit). Frameworks for one language, OS, or domain count as much as general ones, and so do the kernel and shell harnesses. The prompt does not ask for the tool a project wires into its CI, nor for each way of writing a test.

## Sub-kinds
- xUnit family and language unit frameworks: JUnit, NUnit, xUnit.net, MSTest, pytest, unittest, Jest, Mocha, RSpec, Go's testing package
- C and C++ frameworks: CUnit, Check, Unity, CppUTest, Catch2, doctest, googletest, Criterion, Greatest
- behaviour-driven: Cucumber, Behave, Ginkgo, SpecFlow, ScalaTest
- property-based frameworks: QuickCheck, Hypothesis, fast-check
- integration and end-to-end: Robot Framework, Cypress, Playwright Test, TestNG
- kernel and OS suites: KUnit, kselftest, the Linux Test Project (LTP), FreeBSD's ATF and Kyua, illumos's ctests
- shell and script harnesses: bats, shunit2, Sharness, ShellSpec
- system and toolchain harnesses: DejaGnu, the GCC testsuite (dejagnu-driven), Autotest (autoconf's testsuite framework)

## In
- Any framework, runner or harness named by its project or by the kind its docs use, current or historical, for any language or platform.
- Frameworks that ship their own discovery, execution and reporting, even when a language or OS bundles them.
- Kernel and OS test harnesses that the project's own docs call a test framework.
- Selenium, which players name as a test framework. (owner, 2026-12-28)
- Frameworks whose main job is running tests, even if they also bundle a mock or assertion helper (cmocka, googletest).

## Out
- Assertion and matcher libraries alone: Chai, Hamcrest, Should.js, Jasmine's expect().
- Mocking libraries alone: Mockito, Sinon, unittest.mock, gmock on its own (googletest, which ships it, counts).
- Test protocols and report formats: TAP, JUnit XML (the JUnit framework counts; its XML report does not).
- Coverage, fuzzing and benchmarking tools: gcov, Istanbul, AFL, libFuzzer, Google Benchmark, JMH.
- CI services and build tools: GitHub Actions, Jenkins, Maven Surefire, Gradle's test task, CTest, `make check`.
- Browser drivers, not test frameworks: Puppeteer.
- Test calls, files and per-project suites: `assert`, `TEST_F`, `describe()`, `pytest.fixture`, `test_foo.py`, a project's own run-tests.sh.

## Examples
- off-by-one: pytest, JUnit, Jest, RSpec, Mocha
- npe: Hypothesis, Robot Framework, Cucumber, Behave, ScalaTest
- leak: CUnit, CppUTest, Unity, cmocka, Greatest
- race: KUnit, kselftest, ATF, Ginkgo, Criterion
- heisenbug: DejaGnu, Sharness, Kyua, shunit2, ShellSpec

## Rulings
- 2026-12-28 · Selenium is in · by: owner (design/vet/prompts-recheck-2026-12-28.md)
