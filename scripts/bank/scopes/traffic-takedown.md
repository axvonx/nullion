# Scope: Name a site taken down by its own traffic
id: traffic-takedown · by: claude (draft: the owner may veto any line)

A real, documented case of a site or service overwhelmed by its own visitors, or the name for that effect. The failure comes from legitimate demand: a link that sends a crowd, a launch or sale that draws more users than the system was built for. Attacks are out.

## Sub-kinds
- named referral effects: Slashdot effect, Digg effect, Reddit hug of death, Hacker News hug of death, where a popular link sends a crowd to a small site
- flash crowd: the general name for a sudden surge of visitors that a site cannot absorb
- product and service launches: Healthcare.gov launch (2013), Pokémon Go launch (2016), where a launch draws more users than the servers were provisioned for
- ticketing and sale rushes: Ticketmaster's Taylor Swift Eras Tour presale (2022), where a sale opening crashes the site under simultaneous buyers

## In
- Named effects for a surge of legitimate visitors, such as the Slashdot effect or flash crowd
- Documented launches, sales or events whose own users took the service down
- Names people use for the effect when it is a common term, such as "hug of death"

## Out
- DDoS and other attacks, including botnets and scraper floods
- Outages from bugs, bad deploys or DNS failures with no traffic surge behind them
- Thundering herd and cache stampede: internal wake-up or cache-miss effects, not visitors
- Load-testing tools (JMeter, Locust) and defenses (CDNs, rate limiters): neighbours that test or protect, not the takedown itself
- Single failed page loads or slowdowns that did not take the site down

## Examples
- off-by-one: Slashdot effect, Digg effect
- npe: Reddit hug of death, Pokémon Go launch
- leak: Healthcare.gov launch, Ticketmaster Eras Tour presale
- race: flash crowd, Fark effect
- heisenbug: Hacker News hug of death
