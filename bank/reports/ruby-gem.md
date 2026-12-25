# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: Ruby, gem, RubyGems.

## ruby-gem

460 candidates; 409 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| set ⚠ counts said off-by-one | 7 | 7 | 107 | 0.98 | leak | judge (override) | leak | — |
| locale ⚠ counts said npe | 9 | 4 | 50 | 0.85 | race | judge (override) | race | — |
| benchmark ⚠ counts said npe | 0 | 8 | 111 | 0.80 | race | judge (override) | race | — |
| mechanize | 1 | 6 | 45 | 0.77 | npe | counts | leak | — |
| standard ⚠ counts said npe | 2 | 4 | 47 | 0.75 | race | judge (override) | race | — |
| parallel | 1 | 8 | 12 | 0.70 | npe | counts | leak | — |
| colorator | 2 | 6 | 8 | 0.66 | race | judge | race | — |
| colorize | 2 | 6 | 8 | 0.66 | leak | judge | leak | — |
| rails | 0 | 41 | 9 | 0.61 | npe | counts | off-by-one | — |
| addressable | 12 | 0 | 82 | 0.60 | npe | counts | leak | — |
| observer ⚠ counts said npe | 0 | 2 | 55 | 0.56 | race | judge (override) | race | — |
| observable ⚠ counts said npe | 0 | 2 | 55 | 0.56 | heisenbug | judge (override) | heisenbug | — |
| forwardable | 1 | 3 | 10 | 0.54 | leak | counts | race | — |
| http | 1 | 0 | 65 | 0.45 | leak | counts | leak | — |
| equalizer ⚠ counts said leak | 0 | 2 | 12 | 0.43 | heisenbug | judge (override) | heisenbug | — |
| prime | 4 | 1 | 2 | 0.38 | race | judge | race | — |
| commander | 7 | 0 | 4 | 0.35 | race | judge | race | — |
| resolv | 1 | 0 | 17 | 0.33 | leak | counts | race | — |
| columnize | 0 | 1 | 5 | 0.29 | heisenbug | judge | heisenbug | — |
| traces | 1 | 0 | 6 | 0.24 | heisenbug | judge | heisenbug | — |
| matrix | 0 | 0 | 13 | 0.24 | race | counts | race | — |
| debug | 0 | 1 | 2 | 0.23 | race | judge | race | — |
| chronic | 0 | 2 | 0 | 0.20 | race | judge | race | — |
| devise | 0 | 0 | 7 | 0.19 | off-by-one | judge | off-by-one | — |
| date | 0 | 0 | 6 | 0.18 | leak | judge | leak | — |
| pp | 1 | 0 | 1 | 0.13 | race | judge | race | — |
| ffi | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| listen | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| drb | 0 | 1 | 0 | 0.13 | race | judge | race | — |
| logger | 0 | 1 | 0 | 0.13 | leak | judge | leak | — |
| syntax_tree | 0 | 0 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| git | 0 | 0 | 3 | 0.13 | race | judge | race | — |
| responders | 0 | 0 | 3 | 0.13 | heisenbug | judge | heisenbug | — |
| rb-inotify | 2 | 0 | 0 | 0.11 | race | judge | race | — |
| rainbow | 0 | 0 | 2 | 0.10 | leak | judge | leak | — |
| ast | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| liquid | 0 | 0 | 2 | 0.10 | leak | judge | leak | — |
| rouge | 0 | 0 | 2 | 0.10 | leak | judge | leak | — |
| singleton | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| thin | 0 | 0 | 2 | 0.10 | leak | judge | leak | — |
| polyglot | 0 | 0 | 2 | 0.10 | heisenbug | judge | heisenbug | — |
| image_processing | 0 | 0 | 2 | 0.10 | race | judge | race | — |
| syslog | 1 | 0 | 0 | 0.07 | race | judge | race | — |
| rspec | 0 | 0 | 1 | 0.06 | off-by-one | judge | off-by-one | — |
| json | 0 | 0 | 1 | 0.06 | npe | judge | npe | — |
| cocoapods | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| builder | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| mail | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| parser | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| oauth | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| jeweler | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| passenger | 0 | 0 | 1 | 0.06 | leak | judge | leak | — |
| watir | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| sanitize | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| async | 0 | 0 | 1 | 0.06 | race | judge | race | — |
| memoizable | 0 | 0 | 1 | 0.06 | heisenbug | judge | heisenbug | — |
| rake ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| bundler ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| nokogiri ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| puma ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| rack ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| activerecord ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sinatra ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| rubocop ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| minitest ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pry ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| jekyll ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| capybara ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| thor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pg ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mysql2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sqlite3 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| redis ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sequel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| jwt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| omniauth ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| pundit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| faker ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| faraday ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| httparty ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rest-client ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| simplecov ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| webmock ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| vcr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mocha ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| byebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| capistrano ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| selenium-webdriver ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| activesupport ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| actionpack ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| actionmailer ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| activejob ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| activemodel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| activestorage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| actioncable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| actionmailbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| actiontext ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| actionview ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| railties ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rack-test ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rack-protection ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rack-session ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rackup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rspec-expectations ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rspec-mocks ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rspec-support ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rspec-rails ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| shoulda-matchers ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| i18n ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| concurrent-ruby ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| connection_pool ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tzinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| zeitwerk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| globalid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mime-types ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mime-types-data ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mini_mime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| marcel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mini_portile2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| multi_json ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| loofah ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rails-html-sanitizer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rails-dom-testing ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crass ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| racc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| yard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rubocop-ast ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rubocop-performance ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ruby-progressbar ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rubyzip ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| eventmachine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| nio4r ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| websocket-driver ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| websocket-extensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| excon ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| typhoeus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ethon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net-ssh ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| net-scp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| net-sftp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| net-http ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net-imap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net-smtp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net-pop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net-protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| netrc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| public_suffix ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| domain_name ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| http-cookie ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| multipart-post ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| faraday-net_http ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mustermann ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tilt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| temple ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| haml ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| erubi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| kramdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| redcarpet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| coderay ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sass ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sassc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| uglifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| execjs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sprockets ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sprockets-rails ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jbuilder ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rb-fsevent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| method_source ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| diff-lcs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| docile ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| simplecov-html ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| simplecov_json_formatter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hashie ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| highline ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| optimist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| slop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pastel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tty-color ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tty-prompt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| terminal-table ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode-display_width ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| regexp_parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| reline ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| irb ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rbs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| prism ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| psych ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rexml ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| csv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bigdecimal ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| base64 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| erb ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| io-console ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mutex_m ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ostruct ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| prettyprint ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| securerandom ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stringio ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strscan ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| timeout ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tsort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| uri ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| webrick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ruby2_keywords ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| msgpack ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| jmespath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| json_pure ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| json-schema ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| childprocess ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xpath ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| octokit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sawyer ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xcodeproj ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| claide ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cocoapods-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| molinillo ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nanaimo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mercenary ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pathutil ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| safe_yaml ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jekyll-feed ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jekyll-seo-tag ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jekyll-sass-converter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jekyll-watch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| awesome_print ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dotenv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| timecop ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| database_cleaner ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dalli ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bunny ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bootsnap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pry-byebug ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ruby-lsp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| solargraph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| redis-client ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| request_store ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hitimes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| thrift ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| grpc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| google-protobuf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| aws-sigv4 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| aws-eventstream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| aws-partitions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dry-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dry-inflector ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dry-logic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dry-types ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dry-struct ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hpricot | 0 | 0 | 0 | 0.00 | womm | pin | heisenbug | — |
| camping | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| jekyll-sitemap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cucumber ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| unicorn ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| guard ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| foreman ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| arel ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| daemons ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| erubis ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gettext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hoe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| htmlentities ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| http_parser.rb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kramdown-parser-gfm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| launchy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mustache ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net-ftp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| redcloth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ruby_parser ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sass-embedded ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sexp_processor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| thread_safe ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unf_ext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| will_paginate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| zentest ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tins ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| term-ansicolor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| yajl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| trollop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| uuidtools ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| plist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| posix-spawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pkg-config ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fiddle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| forwardable-extended ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| em-websocket ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sass-listen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rmagick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sidekiq ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| factory_bot ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| factory_bot_rails ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bcrypt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| chef ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| resque ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rdoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| delayed_job ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mongo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fluentd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oj ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| stackprof ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| parslet ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| coffee-script ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fakeweb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bson ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| turbolinks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| doorkeeper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| graphql ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| puppet ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| facter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ohai ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mongrel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| treetop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| metasploit-framework ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| padrino ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| grape ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| net-ldap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| httpclient ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| httpx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| oauth2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| warden ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| slim ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| asciidoctor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| roda ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rodauth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| shrine ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| view_component ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| binding_of_caller ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sass-rails ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| coffee-rails ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| jquery-rails ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| web-console ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| webpacker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| spring ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| test-unit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| prawn ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pdf-reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rubocop-rails ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rubocop-minitest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kamal ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rake-compiler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sshkit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bindata ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| useragent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| colored2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| importmap-rails ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| commonmarker ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rack-attack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rack-cache ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| http-accept ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| http-form_data ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| net-http-persistent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| faraday-multipart ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| faraday-retry ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| faraday_middleware ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| simpleidn ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mini_magick ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ruby-vips ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| chunky_png ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rqrcode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rqrcode_core ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rotp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pdf-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ttfunk ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| afm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ascii85 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hashery ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jaro_winkler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unicode-emoji ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tty-screen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tty-cursor ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tty-command ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tty-reader ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cocoapods-downloader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| CFPropertyList ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fastlane ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| airbrussh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcrypt_pbkdf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ed25519 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rbnacl ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| googleapis-common-protos-types ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| amq-protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| elasticsearch ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| elasticsearch-api ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| elasticsearch-transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| elastic-transport ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| docker-api ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fog-core ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fog-json ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| formatador ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| acts_as_list ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| climate_control ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| memoist ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hashdiff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| multi_xml ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| libxml-ruby ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| tomlrb ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| xml-simple ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cgi ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| digest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fileutils ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getoptlong ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pstore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ipaddr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| zlib ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| abbrev ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nkf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| openssl ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| did_you_mean ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| power_assert ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| typeprof ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ruby2ruby ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| language_server-protocol ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| prettier_print ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ruby-prof ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| benchmark-ips ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fast_gettext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mixlib-shellout ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mixlib-config ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| chef-utils ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rubyntlm ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dry-monads ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| virtus ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| coercible ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| axiom-types ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| descendants_tracker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ice_nine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| console ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| io-event ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| fiber-local ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| timers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| cri ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| protobuf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| i18n-tasks ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| terminal-notifier ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gherkin ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| reek ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| authlogic ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| linecache ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| version_gem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| snaky_hash ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hiredis ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flexmock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| friendly_id ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| kgio ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| test-kitchen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| berkshelf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| minitar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hiera ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| draper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pagy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dotenv-rails ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| winrm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rack-proxy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rspec-its ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| geocoder ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sigdump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| little-plugger ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): standard (counts said npe, now race), set (counts said off-by-one, now leak), benchmark (counts said npe, now race), observer (counts said npe, now race), locale (counts said npe, now race), equalizer (counts said leak, now heisenbug), observable (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 14/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:27 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/ruby-gem.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (camping; hpricot): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/ruby-gem.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 710, pass B kept 864 of 4875 harvested lines |
| obvious coverage | PASS | 30/30 obvious answers accepted |
| head recall | PASS | head 17/18 well-known probe answers playable (94%, bar 80% for claude-sonnet-5-5); all depths 90/100 (90%); 0 Inbox-only, 10 added to the Inbox; misses: hanami, falcon, mongoid, cancancan, aws-sdk-core, aws-sdk-s3, whenever, good_job, brakeman, github-pages (design/recall/ruby-gem-probe.md) |
| link coverage | WARN | 9/403 answers have an article (9 found now) (2%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 14/20 with acceptable tier |
| answer count | PASS | 403 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 1 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 4 | 4 |
| Works on my machine | 1 | 0 |
| Null pointer exception | 27 | 27 |
| Memory leak | 125 | 125 |
| Race condition | 231 | 231 |
| Heisenbug | 14 | 14 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 67.

Source gaps (report only, adopting a source is the owner's call): 11 listed answers the bank lacks; 4 proposed sources exist (design/source-audit/ruby-gem.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: camping**: other: _why the lucky stiff wrote Camping as a full MVC web framework in under 4KB of Ruby, before he vanished from the internet in 2009.
- **Works on my machine: hpricot** (insider): Ruby veterans type it to nod at _why's vanished HTML parser, the Nokogiri predecessor, a shibboleth of Ruby lore.

Contenders:

- Bit Flip: mongrel: first: Zed Shaw's Mongrel used a Ragel-generated HTTP parser, and that parser was reused by later Ruby servers including Thin, Unicorn and Puma.
- Bit Flip: trollop: oddity: The trollop gem was renamed to optimist in 2018 because its name was considered offensive, and it was republished under the new name.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## ruby-gem
_Name a Ruby gem_

Works on my machine:
- [ ] pry
- [ ] thor
- [ ] sinatra
- [ ] hpricot
- [ ] mongrel
- [ ] eventmachine
- [ ] redcloth
- [ ] hoe
- [ ] poltergeist
- [ ] other: 

Bit Flip:
- [ ] hpricot
- [ ] camping
- [ ] crass
- [ ] bacon
- [ ] zentest
- [ ] redcloth
- [ ] hirb
- [ ] yajl
- [ ] treetop
- [ ] therubyrhino
- [ ] blankslate
- [ ] binding_of_caller
- [ ] sigdump
- [ ] little-plugger
- [ ] trollop
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 12 |
| harvest | done | 1 |
| filter | done | 98 |
| compare | done | 0 |
| escalate | done | 145 |
| merge | done | 35 |
| aliases | done | 60 |
| recall | done | 54 |
| links | done | 0 |
| precision | done | 10 |
| search | done | 1 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:55 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): unicode-emoji (Real gem (dependency of rubocop/unicode-display_width) but only in package lists; very low direct fame. Actually downloads are high as a transitive dep of rubocop, but unsure it is in the top ~600; judged out.))

- Accepted into their suggested tiers as (auto), no source names them (9): git, geocoder, hanami, mongoid, cancancan, aws-sdk-core, aws-sdk-s3, whenever, brakeman.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/ruby-gem.md: 0.
- Left for you in the Inbox: 58 (58 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:23 UTC (Sonnet; its 60 unsure to Opus, which answered 60; precision check 7/10, second sample 9/10; flagged (rejected): rbnacl (Real per Repology, but from judgement its downloads fall below the ~top-600 cap.); ruby2ruby (Real per Repology, but from judgement it is a niche gem outside the ~top-600 cap.); CanCan (Real gem known from memory, but abandoned, superseded by cancancan and outside the download cap; not hand-added.); scout_apm (From memory: a real APM agent gem, but its downloads likely fall outside the scope's top ~600 cap.))

- Accepted into their suggested tiers as (auto), no source names them (103): useragent, colored2, ruby-vips, rqrcode_core, afm, ascii85, hashery, unicode-emoji, tty-command, commander, cocoapods-downloader, CFPropertyList, amq-protocol, docker-api, sanitize, libxml-ruby, tomlrb, getoptlong, pstore, abbrev, nkf, syslog, typeprof, syntax_tree, prettier_print, equalizer, coercible, axiom-types, descendants_tracker, ice_nine, cri, protobuf, i18n-tasks, terminal-notifier, reek, columnize, memoizable, version_gem, snaky_hash, test-kitchen, minitar, hiera, draper, pagy, winrm, rack-proxy, sigdump, little-plugger, aws-sdk-dynamodb, aws-sdk-ec2, aws-sdk-kms, aws-sdk-lambda, aws-sdk-sns, aws-sdk-sqs, bootstrap-sass, bugsnag, bundler-audit, chef-config, chef-zero, chromedriver-helper, cocoapods-trunk, cssbundling-rails, ddtrace, dogstatsd-ruby, erb_lint, font-awesome-rails, google-apis-core, google-cloud-bigquery, google-cloud-core, google-cloud-env, google-cloud-pubsub, google-cloud-storage, googleauth, honeybadger, jquery-ui-rails, jsbundling-rails, libv8, mixlib-cli, mixlib-log, newrelic_rpm, paperclip, poltergeist, propshaft, protected_attributes, quiet_assets, rollbar, rubocop-capybara, rubocop-factory_bot, rubocop-rake, rubocop-rspec, sentry-rails, sentry-raven, sentry-ruby, skylight, solid_cache, solid_queue, stimulus-rails, stripe, tailwindcss-rails, therubyracer, turbo-rails, twilio-ruby, xcpretty.
- Folded into an existing answer as an alias (1): factory_girl_rails -> factory_bot_rails.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/ruby-gem.md: 12.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
