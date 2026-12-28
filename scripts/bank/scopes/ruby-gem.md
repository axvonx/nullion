# Scope: Name a Ruby gem
id: ruby-gem · by: claude (draft: the owner may veto any line)

A package published as a gem on RubyGems.org that has a notable download count, roughly the top ~600 gems by total downloads. It is named by its gem name (rails, rake, nokogiri), whether it is a library, a framework, a command-line tool or an application shipped as a gem. Gems outside that download cap do not count unless the owner hand-adds them as historical or Bit Flip items.

## Sub-kinds
- frameworks and umbrella gems: rails, sinatra, hanami, padrino, grape
- Rails component gems: activerecord, actionpack, activesupport, activejob, actionmailer, railties, each as its own answer alongside rails
- web servers and middleware: puma, unicorn, thin, rack, rack-test, passenger
- testing and quality: rspec, minitest, capybara, factory_bot, rubocop, simplecov, webmock
- data and parsing: nokogiri, json, csv, bigdecimal, set, mime-types, multi_json
- database and storage: pg, mysql2, sqlite3, redis, sequel, mongoid
- auth and security: devise, bcrypt, omniauth, jwt, cancancan, pundit
- background jobs and infrastructure: sidekiq, resque, delayed_job, fluentd, aws-sdk-core
- build, packaging and dev tooling: bundler, rake, jekyll, pry, thor, rdoc
- app-style gems: metasploit-framework (accepted as "metasploit"), cocoapods, chef, vagrant-style tools when published as gems and inside the cap

## In
- Any gem published on RubyGems.org within the top ~600 by downloads, including tooling gems (fluentd, jekyll, capybara).
- Default and bundled gems that are published on RubyGems.org, such as json, set, csv and bigdecimal, even though they ship with Ruby.
- Individual Rails component gems (activerecord, actionpack) as separate answers, and the rails umbrella gem too.
- App-style gems published on RubyGems, such as metasploit-framework, but only if they are within the cap.
- A gem by its gem name, or by the short project name people use when it maps to one gem (metasploit, rspec).
- Sub-gems of a larger project (rspec-core, rspec-rails, aws-sdk-s3) when each is itself a published gem within the cap.
- Known gems below the download cap, when people name them: discordrb, gosu. (owner, 2026-12-27)

## Out
- RubyGems or the gem tool itself, and Ruby the language.
- Gemstones (ruby, emerald) and other non-programming senses of "gem".
- Non-gem Ruby software, such as Homebrew, rbenv, RVM or Ruby itself.
- Ruby standard library modules that are not published as gems, and class or module names inside a gem (ActiveRecord::Base, Nokogiri::XML).
- Gems outside the download cap: obscure, abandoned or low-download gems, and hijacked or typosquatted names, unless hand-added as a historical or Bit Flip item (hpricot, camping, shoes, strong_password).
- Gem versions, gemspecs, Gemfiles and Gemfile.lock entries; the answer is the gem, not its release or manifest.
- Non-Ruby packages with a similar name, such as npm or PyPI packages and Rails-adjacent JavaScript libraries.

## Examples
- off-by-one: rails, rake, bundler, rspec, devise
- npe: nokogiri, puma, sidekiq, rack, activerecord
- leak: capybara, factory_bot, thor, pg, jekyll
- race: fluentd, actionpack, webmock, cancancan, metasploit
- heisenbug: hpricot, camping, rdoc
