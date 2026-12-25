# Rejected from the test-framework Inbox

Lines inbox-triage.py judged not answers (Sonnet). Move one back to the bank's Inbox to rescue it.

## 2026-12-07

- AssertJ (suggested: leak) — Assertion library alone
- CTest (suggested: leak) — CTest is CMake's test driver, excluded as build tool
- Chai (suggested: leak) — Assertion library alone
- EasyMock (suggested: leak) — EasyMock is a mocking library alone, out of scope.
- FakeIt (suggested: race) — FakeIt is a C++ mocking library alone.
- Foq (suggested: heisenbug) — Foq is an F# mocking library alone.
- gMock (suggested: npe) — Mocking library on its own; scope excludes it.
- Hamcrest (suggested: npe) — Matcher library alone; scope excludes it.
- Hippomocks (suggested: heisenbug) — C++ mocking library alone.
- HtmlUnit (suggested: race) — Headless browser, comparable to excluded browser drivers.
- JMock (suggested: leak) — Mocking library alone.
- LambdaTest (suggested: leak) — Cloud testing platform, not a framework.
- MockBox (suggested: heisenbug) — Mocking library only
- Mockito (suggested: npe) — Mocking library only
- Moq (suggested: leak) — Mocking library only
- NFluent (suggested: heisenbug) — Assertion library only
- PowerMock (suggested: race) — Mocking extension only
- ReadyAPI (suggested: leak) — ReadyAPI is a commercial API testing suite, not a code test framework.
- Rhino Mocks (suggested: race) — Rhino Mocks is a mocking library alone.
- Selenium (suggested: npe) — Selenium is a browser driver, explicitly out of scope.
- Sinon.js (suggested: leak) — Sinon.js is a mocking/spy library alone.
- TestDriven.NET (suggested: race) — TestDriven.NET is a Visual Studio test runner add-in, not a framework.
- Testcontainers (suggested: leak) — Testcontainers provides throwaway containers for tests; not a test runner.
- Traffic Parrot (suggested: heisenbug) — Traffic Parrot is a service virtualization/mocking tool.
- Trompeloeil (suggested: race) — Trompeloeil is a C++ mocking library only.
- Truffle Suite | Truffle Suites (suggested: race) — Truffle Suite is an Ethereum development toolkit, not primarily a test framework.
- Wallaby.js (suggested: race) — Wallaby.js is a continuous test runner IDE tool, not a framework.
- Watir (suggested: leak) — Watir is a browser automation library, like Selenium.
- WireMock (suggested: race) — WireMock is an HTTP mocking tool, not a test framework.
- mockitopp (suggested: race) — mockitopp is a mocking library alone, which is out of scope.
- mockpp (suggested: heisenbug) — mockpp is a mocking library alone, which is out of scope.
- testdouble.js (suggested: heisenbug) — testdouble.js is a test double (mocking) library, not a runner.
- FsMocks (suggested: heisenbug) — FsMocks is a mocking library for F#, not a runner.

## 2026-12-07

- Appium (suggested: npe) — Mobile UI automation/driver tool, like Selenium; not a test framework.
- Artillery (suggested: leak) — Load testing tool, not a test framework.
- EvoSuite (suggested: race) — Automatic test generation tool, not a framework that runs written tests.
- Experitest (suggested: race) — Commercial mobile testing cloud/platform, not a framework.
- Gatling (suggested: leak) — Load testing tool, not a test framework.
- k6 | Grafana K6 (suggested: leak) — Load testing tool; benchmarking/performance out of scope.
- JMeter (suggested: leak) — Load testing tool, not a test framework.
- JMockit (suggested: race) — Mocking library for Java.
- Jukito (suggested: race) — Mocking/DI integration for JUnit with Guice, not a framework itself.
- Locust (suggested: leak) — Load testing tool.
- Mockrunner (suggested: heisenbug) — Mock/stub library for Java EE testing, extends JUnit.
- OpenPojo (suggested: heisenbug) — Library validating POJOs; assertion helper, not a runner.
- Pa11y (suggested: race) — Accessibility checking tool, not a general test framework.
- Pex (suggested: heisenbug) — Microsoft test generation tool, not a runner.
- Randoop (suggested: leak) — Random test generation tool, not a framework.
- Randoop.NET (suggested: heisenbug) — Random test generation tool for .NET, not a framework.
- REST Assured (suggested: leak) — HTTP API assertion/DSL library, used inside other frameworks.
- Supertest (suggested: leak) — HTTP assertion library, used with other frameworks.
- Unexpected (suggested: race) — Unexpected is an assertion library, out of scope
- FluentAssertions (suggested: leak) — Assertion library only, out of scope
- Selenium WebDriver (suggested: npe) — Browser driver, explicitly out of scope
- Typemock Isolator (suggested: heisenbug) — Isolation/mocking library, out of scope
- Typemock Isolator++ (suggested: heisenbug) — C++ mocking/isolation library, out of scope
- WAPT (suggested: heisenbug) — WAPT is a load testing tool, not a test framework.
- atinfo (suggested: heisenbug) — Name of a GitHub user/org, not a framework.
- bodnar-dev (suggested: heisenbug) — GitHub username, not a framework.
- Apache JMeter | http://jmeter.apache.org/ (suggested: leak) — JMeter is a load testing tool, not a test framework per scope.
- BugBug | https://bugbug.io (suggested: race) — BugBug is a commercial no-code web testing SaaS tool.
- Hardhat | https://hardhat.org/ (suggested: race) — Hardhat is an Ethereum development environment, not mainly a test framework.
- ApacheBench | https://httpd.apache.org/docs/2.4/programs/ab.html (suggested: race) — ApacheBench is a benchmarking tool, out of scope.
- Mockito | https://site.mockito.org (suggested: leak) — Mockito is a mocking library alone.
- ReadyAPI | https://smartbear.com/product/ready-api (suggested: heisenbug) — ReadyAPI is a commercial API testing product.
- VRest | https://vrest.io (suggested: race) — VRest is a hosted API testing service.
- Instancio | https://www.instancio.org/ (suggested: heisenbug) — Instancio generates test data, not a test framework.
- LambdaTest | https://www.lambdatest.com/ (suggested: leak) — LambdaTest is a cloud testing service.
- Load Testing Tool | https://www.loadtestingtool.com/ (suggested: heisenbug) — Generic load testing service, not a framework.
- Panaya | https://www.panaya.com/testing/ (suggested: heisenbug) — Panaya is a commercial testing platform.
- Foresight | https://www.runforesight.com (suggested: heisenbug) — Foresight is a CI analytics service.
- Selenium | https://www.seleniumhq.org/download/ (suggested: npe) — Selenium is a browser driver, excluded by scope.
- Zapple | https://zapple.tech (suggested: heisenbug) — Zapple is a commercial platform, not a framework.
- Testomat.io (suggested: race) — Testomat.io is a test management SaaS.

## 2026-12-07

- XMLUnit (suggested: leak) — XML comparison assertion library, not a runner.
- mockcpp | mock++/mockcpp (suggested: race) — Mocking library alone.
- Truffle Suite | https://trufflesuite.com/ (suggested: race) — Truffle Suite is a blockchain dev toolkit, not primarily a test framework.
- Gatling (suggested: heisenbug) — Gatling is a load/performance tool, out of scope as benchmarking.
- Runscope (suggested: heisenbug) — Runscope is an API monitoring service, not a framework.
- TestU01 (suggested: heisenbug) — TestU01 tests random number generators statistically, not software test framework.
- Test Template Framework (suggested: heisenbug) — Test Template Framework is a formal methods technique, not a tool.

## 2026-12-18

- Capybara (suggested: leak) — Capybara is a Ruby acceptance-test driver library used inside RSpec/Cucumber, not a runner itself.
- FsUnit (suggested: heisenbug) — FsUnit is an F# assertion/matcher syntax layer over NUnit/xUnit, not a runner.
- Pact (suggested: leak) — Pact is a consumer-driven contract testing tool, not a general test framework.
- Testify (suggested: race) — Go assertion and mock toolkit; go test does the running.
- React Native Testing Library (suggested: leak) — React Native Testing Library is a utility library for rendering and querying, not a runner.
- Testing Library | The Testing Library (suggested: leak) — Testing Library is a DOM query/utility family, not a runner; used with Jest.
- Watir | http://watir.com/ (suggested: race) — Browser automation driver; tests run under RSpec and similar runners.
- Crawljax (suggested: heisenbug) — Web crawler for Ajax apps, not a test framework.
- Probo (suggested: heisenbug) — A continuous integration service, which the scope excludes.

## 2026-12-25

- Solaris Test Framework (suggested: heisenbug) — the precision check: Not sure it exists under that name; illumos/Solaris used STF historically but evidence is only model memory, so unreliable.
