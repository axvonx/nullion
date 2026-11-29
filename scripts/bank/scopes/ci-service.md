# Scope: Name a continuous integration service
id: ci-service · by: claude (draft: the owner may veto any line)

A hosted or self-hosted system that builds and tests a project's code automatically whenever it changes, and reports the results. Covers the CI servers and services that teams run themselves or rent, whether they are named by their product or by a feature inside a larger platform. Build tools, test frameworks, code hosts and deployment systems are separate things, even when a CI service is built into one of them.

## Sub-kinds
- Hosted CI services: GitHub Actions, CircleCI, Travis CI, Semaphore, Cirrus CI, Bitbucket Pipelines
- Self-hosted CI servers: Jenkins, Hudson, TeamCity, Bamboo, Buildbot, Laminar
- Platform-built CI: GitLab CI/CD, Azure Pipelines, Bitbucket Pipelines, Gitea Actions, Woodpecker CI
- Cloud build services: AWS CodeBuild, Google Cloud Build, Heroku CI
- Pipeline and workflow engines run for CI: Tekton, Concourse, Drone, Argo Workflows, Agola
- Gating and build-farm systems: Zuul, Hydra, Buildkite, Strider CI
- Mobile and app CI: Bitrise, Codemagic, AppVeyor, Xcode Cloud
- Historical CI servers: CruiseControl, Hudson (before its fork into Jenkins), Go CD, Bamboo

## In
- Any named CI service or server, current or historical, hosted or self-hosted.
- A CI feature called by its own product name (GitLab CI, Azure Pipelines, GitHub Actions).
- A CI system known by its project name when people use only that name (Buildbot, Zuul, Hydra).

## Out
- Code hosts and forges (GitHub, GitLab, Bitbucket) as platforms: their CI feature counts only under its own name.
- Build tools and build systems (Make, Bazel, Gradle, Maven, npm scripts).
- Test frameworks and coverage or quality services (pytest, JUnit, Codecov, SonarQube).
- Deployment and continuous delivery tools (Argo CD, Spinnaker, Octopus Deploy, Flux).
- Dependency bots and update services (Dependabot, Renovate).
- CI config files, workflow files and their keys (.travis.yml, Jenkinsfile, `runs-on`).
- Runners, agents and plugins as separate programs (gitlab-runner, buildkite-agent, Jenkins plugins, GitHub Marketplace actions).
- Generic terms (build server, pipeline, continuous delivery) and one team's own instance of a service.

## Examples
- off-by-one: GitHub Actions, Jenkins, Travis CI, CircleCI, GitLab CI
- npe: Buildkite, TeamCity, Azure Pipelines, Bamboo, AWS CodeBuild
- leak: Drone, Semaphore, Bitrise, AppVeyor, Codemagic
- race: Tekton, Concourse, Woodpecker CI, Cirrus CI, Laminar
- heisenbug: Buildbot, Zuul, Hydra, Strider CI, Agola
