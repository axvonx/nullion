# Authority discovery: rust-crate (Name a Rust crate)

Pages found by web search, fetched and parsed here. head = how many of the bank's head answers the page names (a list of this category names most of them); bank = all answers it names; new = its list items the bank lacks.

- · https://static.crates.io/db-dump.tar.gz: head 19/292, bank 27/879, 0 list items. The official crates.io database dump, rebuilt every 24 hours. Its crates.csv file lists every published crate name. versions.csv adds each crate's versions.
- · https://github.com/dtolnay/db-dump: head 16/292, bank 20/879, 106 list items. A library for parsing the crates.io dump, including the crates table of all crate names. Useful for a harvest script.
- · https://github.com/rust-lang/crates.io-index: head 11/292, bank 16/879, 191 list items. The official registry index. It holds one file per crate, named after the crate, so a directory walk lists every crate on crates.io.
- · https://crates.io/api/v1/crates?page=1&per_page=100&sort=alphabetical: head 9/292, bank 12/879, 0 list items. The paginated crates.io API. It returns crate names as JSON in alphabetical order, so a script can walk it to the end. The registry asks crawlers to limit reque
- ✗ https://crates.io/data-access: HTTPError: HTTP Error 404: Not Found
- ✗ https://crates.io/crates?sort=alphabetical: HTTPError: HTTP Error 404: Not Found
