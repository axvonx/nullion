# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: PHP.

## php-function

957 candidates; 919 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| file | 3 | 5 | 22 | 0.93 | off-by-one | counts | npe | — |
| time | 1 | 6 | 61 | 0.93 | off-by-one | counts | off-by-one | — |
| extract | 0 | 2 | 22 | 0.73 | npe | counts | leak | — |
| cos | 0 | 2 | 6 | 0.61 | leak | judge | leak | — |
| is_a ⚠ counts said npe | 4 | 0 | 49 | 0.60 | race | judge (override) | race | — |
| current | 2 | 0 | 21 | 0.53 | leak | counts | leak | — |
| define | 2 | 0 | 14 | 0.49 | leak | counts | npe | — |
| defined | 2 | 0 | 14 | 0.49 | leak | counts | leak | — |
| copy | 1 | 1 | 1 | 0.45 | npe | judge | npe | — |
| each ⚠ counts said leak | 0 | 0 | 42 | 0.40 | heisenbug | judge (override) | heisenbug | — |
| link | 2 | 0 | 5 | 0.39 | race | judge | race | — |
| range | 1 | 0 | 8 | 0.36 | npe | judge | npe | — |
| end | 0 | 0 | 21 | 0.33 | leak | counts | leak | — |
| min | 0 | 1 | 1 | 0.33 | npe | judge | npe | — |
| log | 1 | 0 | 5 | 0.32 | leak | judge | leak | — |
| key | 0 | 0 | 12 | 0.27 | race | counts | leak | — |
| serialize | 0 | 1 | 0 | 0.25 | npe | judge | npe | — |
| base64_encode | 0 | 1 | 0 | 0.25 | npe | judge | npe | — |
| compact | 0 | 0 | 7 | 0.22 | leak | judge | leak | — |
| next | 0 | 0 | 6 | 0.21 | leak | judge | leak | — |
| date | 0 | 0 | 4 | 0.17 | off-by-one | judge | off-by-one | — |
| constant | 0 | 0 | 4 | 0.17 | leak | judge | leak | — |
| fsync | 1 | 0 | 0 | 0.13 | race | judge | race | — |
| stat | 1 | 0 | 0 | 0.13 | leak | judge | leak | — |
| symlink | 1 | 0 | 0 | 0.13 | leak | judge | leak | — |
| flush | 1 | 0 | 0 | 0.13 | leak | judge | leak | — |
| count | 0 | 0 | 2 | 0.12 | off-by-one | judge | off-by-one | — |
| sort | 0 | 0 | 2 | 0.12 | off-by-one | judge | off-by-one | — |
| assert | 0 | 0 | 2 | 0.12 | leak | judge | leak | — |
| dl | 0 | 0 | 2 | 0.12 | heisenbug | judge | heisenbug | — |
| join | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| reset | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| clamp | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| max | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| round | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| touch | 0 | 0 | 1 | 0.07 | leak | judge | leak | — |
| header | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| pack | 0 | 0 | 1 | 0.07 | race | judge | race | — |
| sleep | 0 | 0 | 1 | 0.07 | npe | judge | npe | — |
| addcslashes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| addslashes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bin2hex ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| chr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chunk_split ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| convert_cyr_string ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| convert_uudecode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| convert_uuencode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| count_chars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| crc32 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| crypt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| explode ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| fprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_html_translation_table ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hebrev ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hebrevc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hex2bin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| html_entity_decode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| htmlentities ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| htmlspecialchars ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| htmlspecialchars_decode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| implode ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| lcfirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| levenshtein ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| localeconv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ltrim ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| md5 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| md5_file ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| metaphone ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| money_format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nl_langinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| nl2br ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| number_format ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ord ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| parse_str ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| printf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| quoted_printable_decode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| quoted_printable_encode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| quotemeta ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rtrim ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| setlocale ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sha1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sha1_file ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| similar_text ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| soundex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sscanf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| str_contains ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| str_decrement ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| str_ends_with ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| str_getcsv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| str_increment ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| str_ireplace ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| str_pad ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| str_repeat ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| str_replace ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| str_rot13 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| str_shuffle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| str_split ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| str_starts_with ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| str_word_count ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strcasecmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strchr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strcmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strcoll ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strcspn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strip_tags ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| stripcslashes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stripos ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| stripslashes ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| stristr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strlen ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| strnatcasecmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strnatcmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strncasecmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strncmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strpbrk ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| strrchr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strrev ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strripos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strrpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strspn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| strstr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strtok ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strtolower ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strtoupper ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strtr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| substr ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| substr_compare ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| substr_count ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| substr_replace ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| trim ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ucfirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| ucwords ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| utf8_decode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| utf8_encode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| vfprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| vsprintf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| wordwrap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_all ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_any ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_change_key_case ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_chunk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_column ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_combine ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_count_values ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_diff ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_diff_assoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_diff_key ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_diff_uassoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| array_diff_ukey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| array_fill ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_fill_keys ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_filter ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_find ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_find_key ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_first ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_flip ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_intersect ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_intersect_assoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_intersect_key ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_intersect_uassoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| array_intersect_ukey ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| array_is_list ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_key_exists ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_key_first ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_key_last ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_keys ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_last ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_map ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_merge ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_merge_recursive ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_multisort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_pad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_pop ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_product ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_push ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_rand ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_reduce ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_replace ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_replace_recursive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_reverse ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_search ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_shift ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_slice ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_splice ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_sum ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_udiff ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_udiff_assoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| array_udiff_uassoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| array_uintersect ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| array_uintersect_assoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| array_uintersect_uassoc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| array_unique ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_unshift ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_values ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| array_walk ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| array_walk_recursive ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| arsort ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| asort ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| in_array ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| krsort ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ksort ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| natcasesort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| natsort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| prev ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rsort ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| shuffle ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| sizeof ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| uasort ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| uksort ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| usort ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| abs ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| acos ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| acosh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| asin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| asinh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| atan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| atan2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| atanh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| base_convert ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bindec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ceil ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| cosh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| decbin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| dechex ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| decoct ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| deg2rad ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| exp ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| expm1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fdiv ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| floor ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fmod ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fpow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| hexdec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| hypot ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| intdiv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_finite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_infinite ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_nan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| log10 ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| log1p ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| octdec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pi ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pow ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| rad2deg ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sin ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sinh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| sqrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| tan ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tanh ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| basename ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| chgrp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| chmod ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| chown ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| clearstatcache ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| dirname ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| disk_free_space ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| disk_total_space ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fclose ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fdatasync ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| feof ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fflush ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fgetc ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fgetcsv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fgets ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fgetss ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| file_exists ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| file_get_contents ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| file_put_contents ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fileatime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| filectime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| filegroup ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fileinode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| filemtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fileowner ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fileperms ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| filesize ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| filetype ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flock ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fnmatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fpassthru ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fputcsv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fputs ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fread ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| fscanf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fseek ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fstat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ftell ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ftruncate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fwrite ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| glob ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_dir ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| is_executable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_file ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| is_link ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_readable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_uploaded_file ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_writable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| lchgrp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lchown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| linkinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lstat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mkdir ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| move_uploaded_file ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| parse_ini_file ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| parse_ini_string ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pathinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| pclose ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| popen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| readfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| readlink ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| realpath ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| realpath_cache_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| realpath_cache_size ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rename ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| rewind ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rmdir ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| set_file_buffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| tempnam ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| tmpfile ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| umask ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unlink ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| checkdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| date_add ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_create ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| date_create_from_format ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_create_immutable ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_create_immutable_from_format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| date_date_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_default_timezone_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| date_default_timezone_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| date_diff ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| date_format ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| date_get_last_errors ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_interval_create_from_date_string ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| date_interval_format ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_isodate_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| date_modify ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_offset_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| date_parse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_parse_from_format ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| date_sub ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_sun_info ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| date_sunrise ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| date_sunset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| date_time_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_timestamp_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_timestamp_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| date_timezone_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| date_timezone_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gettimeofday ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmdate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gmmktime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmstrftime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| idate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| localtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| microtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mktime ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| strftime ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strptime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| strtotime ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| timezone_abbreviations_list ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| timezone_identifiers_list ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| timezone_location_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| timezone_name_from_abbr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| timezone_name_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| timezone_offset_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| timezone_open ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| timezone_transitions_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| timezone_version_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| boolval ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| debug_zval_dump ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| doubleval ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| floatval ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| get_debug_type ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_defined_vars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_resource_id ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_resource_type ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gettype ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| intval ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| is_array ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| is_bool ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_callable ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_countable ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_double ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_float ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_int ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| is_iterable ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_long ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_null ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| is_numeric ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| is_object ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_real ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| is_resource ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_scalar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_string ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| print_r ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| settype ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| strval ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| unserialize ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| var_dump ⚠ no evidence | 0 | 0 | 0 | 0.00 | off-by-one | judge | off-by-one | — |
| var_export ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| call_user_func ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| call_user_func_array ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| create_function ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| forward_static_call ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| forward_static_call_array ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| func_get_arg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| func_get_args ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| func_num_args ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| function_exists ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| get_defined_functions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| register_shutdown_function ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| register_tick_function ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unregister_tick_function ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_check_encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_chr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_convert_case ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mb_convert_encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mb_convert_kana ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_convert_variables ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_decode_mimeheader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_decode_numericentity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_detect_encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mb_detect_order ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_encode_mimeheader ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_encode_numericentity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_encoding_aliases ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_match ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_replace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_replace_callback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_search ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_search_getpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_search_getregs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_search_init ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_search_pos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_search_regs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_ereg_search_setpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_eregi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_eregi_replace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_get_info ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_http_input ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_http_output ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_internal_encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mb_language ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_lcfirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_list_encodings ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_ltrim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_ord ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_output_handler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_parse_str ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_preferred_mime_name ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_regex_encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_regex_set_options ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_rtrim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_scrub ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_send_mail ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_split ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_str_pad ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_str_split ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mb_strcut ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_strimwidth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_stripos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_stristr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_strlen ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| mb_strpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mb_strrchr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_strrichr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_strripos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_strrpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_strstr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_strtolower ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mb_strtoupper ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mb_strwidth ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_substitute_character ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mb_substr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mb_substr_count ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_trim ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| mb_ucfirst ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| preg_filter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| preg_grep ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| preg_last_error ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| preg_last_error_msg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| preg_match ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| preg_match_all ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| preg_quote ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| preg_replace ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| preg_replace_callback ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| preg_replace_callback_array ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| preg_split ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curl_close ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curl_copy_handle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_errno ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curl_error ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curl_escape ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_exec ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curl_getinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curl_init ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curl_multi_add_handle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curl_multi_close ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curl_multi_errno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_multi_exec ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curl_multi_get_handles ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_multi_getcontent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curl_multi_info_read ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curl_multi_init ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curl_multi_remove_handle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curl_multi_select ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| curl_multi_setopt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_multi_strerror ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_pause ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_reset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_setopt ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curl_setopt_array ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| curl_share_close ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_share_errno ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_share_init ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_share_init_persistent ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_share_setopt ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_share_strerror ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_strerror ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_unescape ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_upkeep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| curl_version ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gd_info ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getimagesize ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getimagesizefromstring ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| image_type_to_extension ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| image_type_to_mime_type ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| image2wbmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imageaffine ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imageaffinematrixconcat ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imageaffinematrixget ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagealphablending ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imageantialias ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagearc ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imageavif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagebmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagechar ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecharup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolorallocate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagecolorallocatealpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecolorat ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecolorclosest ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecolorclosestalpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolorclosesthwb ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolordeallocate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecolorexact ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolorexactalpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolormatch ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolorresolve ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolorresolvealpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolorset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolorsforindex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecolorstotal ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecolortransparent ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imageconvolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecopymerge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecopymergegray ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecopyresampled ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagecopyresized ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecreate ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagecreatefromavif ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecreatefrombmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecreatefromgd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecreatefromgd2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecreatefromgd2part ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecreatefromgif ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagecreatefromjpeg ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagecreatefrompng ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagecreatefromstring ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecreatefromtga ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecreatefromwbmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecreatefromwebp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecreatefromxbm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecreatefromxpm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagecreatetruecolor ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagecrop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagecropauto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagedashedline ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagedestroy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imageellipse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagefill ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagefilledarc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagefilledellipse ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagefilledpolygon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagefilledrectangle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagefilltoborder ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagefilter ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imageflip ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagefontheight ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagefontwidth ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imageftbbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagefttext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagegammacorrect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagegd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagegd2 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagegetclip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagegetinterpolation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagegif ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagegrabscreen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagegrabwindow ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imageinterlace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imageistruecolor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagejpeg ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagelayereffect ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imageline ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imageloadfont ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imageopenpolygon ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagepalettecopy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagepalettetotruecolor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagepng ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| imagepolygon ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagerectangle ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imageresolution ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagerotate ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagesavealpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagescale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagesetbrush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagesetclip ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagesetinterpolation ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagesetpixel ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagesetstyle ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagesetthickness ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagesettile ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagestring ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagestringup ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagesx ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagesy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagetruecolortopalette ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagettfbbox ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagettftext ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagetypes ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagewbmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| imagewebp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| imagexbm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iptcembed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iptcparse ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| jpeg2wbmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| png2wbmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ctype_alnum ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ctype_alpha ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ctype_cntrl ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ctype_digit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ctype_graph ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ctype_lower ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ctype_print ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ctype_punct ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ctype_space ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ctype_upper ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ctype_xdigit ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| base64_decode ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| get_headers ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_meta_tags ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| http_build_query ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| parse_url ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| rawurldecode ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| rawurlencode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| urldecode ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| urlencode ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| bcadd ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bcceil ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bccomp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcdiv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bcdivmod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bcfloor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bcmod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcmul ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| bcpow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcpowmod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcround ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bcscale ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcsqrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| bcsub ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gmp_abs ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_add ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_and ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_binomial ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_clrbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_cmp ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_com ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_div ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_div_q ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_div_qr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_div_r ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_divexact ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_export ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_fact ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_gcd ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_gcdext ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_hamdist ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_import ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_init ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_intval ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_invert ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_jacobi ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_kronecker ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_lcm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_legendre ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_mod ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_mul ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_neg ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_nextprime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_or ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_perfect_power ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_perfect_square ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_popcount ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_pow ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_powm ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_prob_prime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_random ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_random_bits ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_random_range ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_random_seed ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_root ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_rootrem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_scan0 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_scan1 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_setbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_sign ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_sqrt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_sqrtrem ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_strval ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_sub ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gmp_testbit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gmp_xor ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| checkdnsrr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| closelog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dns_check_record ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dns_get_mx ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| dns_get_record ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fsockopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gethostbyaddr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gethostbyname ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| gethostbynamel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gethostname ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getmxrr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getprotobyname ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getprotobynumber ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getservbyname ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getservbyport ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| header_register_callback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| header_remove ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| headers_list ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| headers_sent ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| http_clear_last_response_headers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| http_get_last_response_headers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| http_response_code ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| inet_ntop ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| inet_pton ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ip2long ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| long2ip ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| net_get_interfaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| openlog ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pfsockopen ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| request_parse_body ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| setcookie ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| setrawcookie ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| socket_get_status ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_set_blocking ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_set_timeout ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| syslog ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| connection_aborted ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| connection_status ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| get_browser ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| highlight_file ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| highlight_string ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| hrtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ignore_user_abort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| php_strip_whitespace ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sapi_windows_cp_conv ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sapi_windows_cp_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sapi_windows_cp_is_utf8 ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sapi_windows_cp_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sapi_windows_generate_ctrl_event ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sapi_windows_set_ctrl_handler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sapi_windows_vt100_support ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| show_source ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sys_getloadavg ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| time_nanosleep ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| time_sleep_until ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uniqid ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| unpack ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| usleep ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| assert_options ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cli_get_process_title ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| cli_set_process_title ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| extension_loaded ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gc_collect_cycles ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gc_disable ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gc_enable ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gc_enabled ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| gc_mem_caches ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| gc_status ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| get_cfg_var ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| get_current_user ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_defined_constants ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_extension_funcs ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| get_include_path ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_included_files ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_loaded_extensions ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_magic_quotes_gpc | 0 | 0 | 0 | 0.00 | bitflip | pin | heisenbug | — |
| get_magic_quotes_runtime ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| get_required_files ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| get_resources ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getenv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| getlastmod ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getmygid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getmyinode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getmypid ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getmyuid ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| getopt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| getrusage ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ini_alter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ini_get ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ini_get_all ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ini_parse_quantity ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ini_restore ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ini_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| memory_get_peak_usage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| memory_get_usage ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| memory_reset_peak_usage ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| php_ini_loaded_file ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| php_ini_scanned_files ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| php_sapi_name ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| php_uname ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| phpcredits ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| phpinfo ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| phpversion ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| putenv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| restore_include_path ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| set_include_path ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| set_time_limit ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| sys_get_temp_dir ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| version_compare ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| zend_thread_id ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| zend_version ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ob_clean ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ob_end_clean ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ob_end_flush ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ob_flush ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ob_get_clean ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ob_get_contents ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ob_get_flush ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ob_get_length ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ob_get_level ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ob_get_status ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ob_implicit_flush ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ob_list_handlers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ob_start ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| output_add_rewrite_var ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| output_reset_rewrite_vars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_abort ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_cache_expire ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_cache_limiter ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_commit ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_create_id ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| session_decode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_destroy ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| session_encode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_gc ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_get_cookie_params ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| session_id ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| session_module_name ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_name ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| session_regenerate_id ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| session_register_shutdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_reset ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| session_save_path ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| session_set_cookie_params ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| session_set_save_handler ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| session_start ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| session_status ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| session_unset ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| session_write_close ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_bucket_append ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_bucket_make_writeable ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_bucket_new ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_bucket_prepend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_clear_errors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_context_create ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| stream_context_get_default ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_context_get_options ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_context_get_params ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_context_set_default ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_context_set_option ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_context_set_options ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_context_set_params ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_copy_to_stream ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_filter_append ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_filter_prepend ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_filter_register ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_filter_remove ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_get_contents ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| stream_get_filters ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_get_line ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_get_meta_data ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_get_transports ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_get_wrappers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_is_local ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_isatty ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_last_errors ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_wrapper_register ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_resolve_include_path ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_select ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_set_chunk_size ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_set_read_buffer ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_socket_accept ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_socket_client ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_socket_enable_crypto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_socket_get_name ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_socket_pair ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_socket_recvfrom ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_socket_sendto ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_socket_server ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| stream_socket_shutdown ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_supports_lock ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_wrapper_restore ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_wrapper_unregister ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| class_alias ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| class_exists ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| enum_exists ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_called_class ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_class ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| get_class_methods ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_class_vars ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_declared_classes ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| get_declared_interfaces ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| get_declared_traits ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| get_mangled_object_vars ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| get_object_vars ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| get_parent_class ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| interface_exists ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_subclass_of ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| method_exists ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| property_exists ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| trait_exists ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iconv ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| iconv_get_encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iconv_mime_decode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iconv_mime_decode_headers ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iconv_mime_encode ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iconv_set_encoding ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iconv_strlen ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iconv_strpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| iconv_strrpos ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iconv_substr ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ob_iconv_handler ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| stream_notification_callback ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): each (counts said leak, now heisenbug), is_a (counts said npe, now race)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none


## Precision sample

20/20 sampled answers are members (100%); 20/20 also have an acceptable tier. Not members: none.

## Pipeline report

Generated 2026-12-06 09:10 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/php-function.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (get_magic_quotes_gpc; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)
- scripts/bank/obvious-draft/php-function.json was drafted by an LLM: glance at it (approval moves it to scripts/bank/obvious/)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 964, pass B kept 965 of 1001 harvested lines |
| obvious coverage | PASS | 58/58 obvious answers accepted |
| head recall | PASS | head 16/17 well-known probe answers playable (94%, bar 80% for claude-sonnet-5-5); all depths 105/114 (92%); 0 Inbox-only, 9 added to the Inbox; misses: lcg_value, easter_date, jdtogregorian, simplexml_load_string, libxml_use_internal_errors, split, mysql_real_escape_string, set_magic_quotes_runtime, call_user_method (design/recall/php-function-probe.md) |
| link coverage | WARN | 13/966 answers have an article (13 found now) (1%); score.py looks up the rest itself |
| precision | PASS | 20/20 sampled answers are members (100%), 20/20 with acceptable tier |
| answer count | PASS | 966 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 12 | 12 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 100 | 100 |
| Memory leak | 220 | 220 |
| Race condition | 303 | 303 |
| Heisenbug | 330 | 330 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 10.

Source gaps (report only, adopting a source is the owner's call): 9 listed answers the bank lacks; 16 proposed sources exist (design/source-audit/php-function.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: get_magic_quotes_gpc**: cautionary: It checked for magic quotes, PHP's automatic escaping of request input, which was deprecated in 5.3 and removed in 5.4 as a security misfeature; the function then returned false until it was itself removed in PHP 8.0.
- **Works on my machine: none**: No candidate is known as the clever pick with a nameable reputation. levenshtein is a sincere textbook answer and the manual examples already use it. str_rot13 and similar_text are plausible but mostly typed sincerely.

Contenders:

- Bit Flip: hebrev: oddity: PHP's core string library includes a function dedicated to converting logical-order Hebrew text into visual-order Hebrew, and its sibling hebrevc was removed in PHP 8.0.
- Bit Flip: convert_cyr_string: oddity: PHP once shipped a core function that converted text between Cyrillic character sets such as KOI8-R, Windows-1251 and ISO-8859-5; it was removed in PHP 8.0.
- Works on my machine: str_rot13: Players type it for the ROT13 in-joke, but many would also give it sincerely, so it likely fails the sincere-answer test.
- Works on my machine: similar_text: Insiders know its odd, order-dependent similarity algorithm and its percent-by-reference output, but it is a fairly common sincere answer.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## php-function
_Name a PHP function_

Works on my machine:
- [ ] levenshtein
- [ ] str_rot13
- [ ] similar_text
- [ ] other: 

Bit Flip:
- [ ] hebrev
- [ ] convert_cyr_string
- [ ] imagecolorclosesthwb
- [ ] hebrevc
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 46 |
| harvest | done | 7 |
| filter | done | 167 |
| compare | done | 0 |
| escalate | done | 6 |
| merge | done | 42 |
| aliases | done | 119 |
| recall | done | 71 |
| links | done | 0 |
| precision | done | 9 |
| search | done | 3 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 15:08 UTC (Sonnet; precision check 9/9)

- Accepted into their suggested tiers as (auto), no source names them (9): lcg_value, easter_date, jdtogregorian, simplexml_load_string, libxml_use_internal_errors, split, mysql_real_escape_string, set_magic_quotes_runtime, call_user_method.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/php-function.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 12:19 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 9/10; flagged (rejected): stream_notification_callback (The php/doc-en stream file name is real, but the page documents a callback signature the user implements, not a function PHP provides.))

- Accepted into their suggested tiers as (auto), no source names them (84): bindtextdomain, bzcompress, class_implements, collator_compare, collator_create, debug_backtrace, dom_import_simplexml, error_log, error_reporting, escapeshellarg, exec, exif_read_data, finfo_open, ftp_connect, ftp_get, ftp_login, ftp_put, gettext, grapheme_strlen, gzcompress, gzencode, gzopen, hash, hash_equals, hash_hmac, idn_to_ascii, imap_open, iterator_to_array, json_last_error, json_validate, ldap_bind, ldap_connect, ldap_search, locale_get_default, mail, mime_content_type, msgfmt_format_message, mysqli_connect, mysqli_fetch_assoc, mysqli_real_escape_string, ngettext, normalizer_normalize, numfmt_create, numfmt_format, odbc_connect, odbc_exec, opcache_reset, opendir, openssl_encrypt, openssl_random_pseudo_bytes, passthru, password_hash, password_verify, pcntl_fork, pcntl_signal, pg_connect, pg_query, posix_getpid, posix_kill, proc_open, random_bytes, readline, scandir, sem_acquire, set_error_handler, set_exception_handler, shell_exec, shmop_open, simplexml_load_file, snmpget, snmpwalk, socket_bind, socket_create, socket_select, sodium_crypto_secretbox, spl_autoload_register, spl_object_hash, system, token_get_all, transliterator_transliterate, trigger_error, xml_parser_create, xmlwriter_open_memory, zip_open.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/php-function.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
