# Scoring report

Corpora: kernel, dblp, arxiv. score = Σ weight × min(1, log1p(count)/log1p(reference)) / Σ weight, reference = count ranked 3 in the category; weights {'kernel': 0.5, 'dblp': 1.0, 'arxiv': 1.0}; cut-offs [('off-by-one', 0.88), ('npe', 0.56), ('leak', 0.32), ('race', 0.22)].

Counts only rows that also mention: C++, std::, standard library.

## cpp-stdlib-name

222 candidates; 111 with no evidence.

| answer | kernel | dblp | arxiv | score | tier | source | judge | bank file |
|---|---|---|---|---|---|---|---|---|
| data ⚠ counts said off-by-one | 345 | 1200 | 6434 | 1.00 | race | judge (override) | race | — |
| function | 707 | 510 | 5175 | 0.99 | off-by-one | counts | npe | — |
| generate ⚠ counts said off-by-one | 204 | 791 | 9239 | 0.98 | race | judge (override) | race | — |
| set | 782 | 223 | 6736 | 0.95 | off-by-one | counts | off-by-one | — |
| map | 163 | 211 | 1737 | 0.86 | npe | counts | off-by-one | — |
| locale ⚠ counts said npe | 58 | 254 | 2525 | 0.85 | race | judge (override) | race | — |
| allocator | 190 | 258 | 606 | 0.83 | npe | counts | leak | — |
| complex | 17 | 214 | 4588 | 0.83 | npe | counts | leak | — |
| size ⚠ counts said npe | 220 | 67 | 3124 | 0.82 | race | judge (override) | race | — |
| sample ⚠ counts said npe | 85 | 80 | 2358 | 0.79 | race | judge (override) | race | — |
| vector | 34 | 149 | 1485 | 0.78 | npe | counts | off-by-one | — |
| includes ⚠ counts said npe | 295 | 22 | 3920 | 0.77 | race | judge (override) | race | — |
| transform | 9 | 208 | 1966 | 0.77 | npe | counts | npe | — |
| array | 133 | 153 | 419 | 0.77 | npe | counts | npe | — |
| find | 55 | 51 | 3496 | 0.76 | npe | counts | off-by-one | — |
| projected ⚠ counts said npe | 11 | 195 | 1458 | 0.76 | heisenbug | judge (override) | heisenbug | — |
| search | 14 | 124 | 1203 | 0.73 | npe | counts | leak | — |
| distance | 6 | 140 | 1549 | 0.72 | npe | counts | leak | — |
| advance | 16 | 98 | 1302 | 0.72 | npe | counts | leak | — |
| any | 216 | 10 | 4116 | 0.72 | npe | counts | leak | — |
| queue | 135 | 166 | 123 | 0.72 | npe | counts | npe | — |
| format | 278 | 41 | 461 | 0.71 | npe | counts | leak | — |
| iterator | 14 | 87 | 1283 | 0.71 | npe | counts | leak | — |
| future | 53 | 39 | 1080 | 0.69 | npe | counts | leak | — |
| pair | 31 | 34 | 1497 | 0.68 | npe | counts | npe | — |
| count | 100 | 28 | 786 | 0.68 | npe | counts | npe | — |
| partition | 10 | 84 | 801 | 0.67 | npe | counts | leak | — |
| variant | 18 | 47 | 1091 | 0.67 | npe | counts | leak | — |
| thread | 40 | 79 | 286 | 0.67 | npe | counts | npe | — |
| align ⚠ counts said npe | 28 | 37 | 1057 | 0.67 | heisenbug | judge (override) | heisenbug | — |
| remove | 93 | 25 | 611 | 0.66 | npe | counts | leak | — |
| string | 77 | 47 | 295 | 0.66 | npe | counts | off-by-one | — |
| next | 51 | 32 | 663 | 0.66 | npe | counts | leak | — |
| ratio ⚠ counts said npe | 15 | 47 | 928 | 0.65 | race | judge (override) | race | — |
| max | 86 | 23 | 672 | 0.65 | npe | counts | npe | — |
| bind | 45 | 80 | 191 | 0.65 | npe | counts | leak | — |
| list | 165 | 21 | 452 | 0.65 | npe | counts | off-by-one | — |
| equal | 34 | 28 | 867 | 0.65 | npe | counts | leak | — |
| move | 29 | 40 | 491 | 0.64 | npe | counts | npe | — |
| stack | 41 | 40 | 334 | 0.63 | npe | counts | npe | — |
| exception | 52 | 35 | 318 | 0.63 | npe | counts | npe | — |
| atomic | 63 | 35 | 234 | 0.62 | npe | counts | leak | — |
| expected | 50 | 11 | 969 | 0.61 | npe | counts | leak | — |
| reverse | 14 | 44 | 351 | 0.60 | npe | counts | npe | — |
| forward | 14 | 27 | 523 | 0.59 | npe | counts | leak | — |
| identity ⚠ counts said npe | 25 | 12 | 821 | 0.58 | race | judge (override) | race | — |
| min | 44 | 10 | 637 | 0.58 | npe | counts | npe | — |
| replace | 38 | 10 | 664 | 0.58 | npe | counts | leak | — |
| unique | 13 | 14 | 897 | 0.57 | npe | counts | leak | — |
| optional | 159 | 8 | 266 | 0.57 | npe | counts | npe | — |
| fill | 115 | 9 | 244 | 0.56 | npe | counts | npe | — |
| copy | 47 | 11 | 268 | 0.55 | leak | counts | npe | — |
| sort ⚠ counts said leak | 24 | 18 | 173 | 0.53 | off-by-one | judge (override) | off-by-one | — |
| insert_iterator | 22 | 15 | 230 | 0.53 | leak | counts | race | — |
| rotate | 6 | 28 | 239 | 0.53 | leak | counts | leak | — |
| barrier | 16 | 14 | 297 | 0.53 | leak | counts | race | — |
| exchange | 12 | 15 | 292 | 0.52 | leak | counts | leak | — |
| lower_bound | 2 | 10 | 1480 | 0.52 | leak | counts | leak | — |
| merge | 10 | 19 | 224 | 0.52 | leak | counts | leak | — |
| hash | 15 | 15 | 193 | 0.51 | leak | counts | leak | — |
| print | 26 | 24 | 56 | 0.50 | leak | counts | leak | — |
| swap | 13 | 18 | 120 | 0.50 | leak | counts | npe | — |
| span | 3 | 9 | 706 | 0.49 | leak | counts | leak | — |
| ios | 62 | 3 | 180 | 0.47 | leak | counts | race | — |
| upper_bound | 3 | 4 | 1010 | 0.47 | leak | counts | leak | — |
| all_of | 27 | 3 | 285 | 0.46 | leak | counts | leak | — |
| mismatch | 7 | 10 | 169 | 0.46 | leak | counts | race | — |
| for_each | 70 | 0 | 959 | 0.46 | leak | counts | npe | — |
| empty | 27 | 2 | 138 | 0.41 | leak | counts | race | — |
| tuple | 4 | 4 | 107 | 0.37 | leak | counts | npe | — |
| invoke | 43 | 0 | 73 | 0.33 | leak | counts | leak | — |
| any_of | 27 | 0 | 92 | 0.32 | leak | counts | leak | — |
| latch | 0 | 20 | 10 | 0.30 | race | counts | race | — |
| in_place | 3 | 1 | 53 | 0.27 | race | counts | race | — |
| destroy | 18 | 0 | 41 | 0.27 | race | counts | race | — |
| none_of | 5 | 0 | 89 | 0.27 | race | counts | leak | — |
| clamp | 1 | 3 | 18 | 0.25 | race | counts | leak | — |
| priority_queue | 1 | 4 | 12 | 0.24 | race | counts | leak | — |
| binary_search | 0 | 2 | 40 | 0.24 | race | counts | leak | — |
| mutex ⚠ counts said race | 34 | 0 | 12 | 0.24 | npe | judge (override) | npe | — |
| runtime_error ⚠ counts said race | 0 | 4 | 14 | 0.23 | npe | judge (override) | npe | — |
| text_encoding | 0 | 2 | 20 | 0.21 | heisenbug | counts | heisenbug | — |
| minmax | 0 | 4 | 8 | 0.20 | race | judge | race | — |
| shuffle ⚠ counts said heisenbug | 0 | 0 | 49 | 0.18 | leak | judge (override) | leak | — |
| unreachable_sentinel | 3 | 0 | 14 | 0.17 | heisenbug | counts | heisenbug | — |
| is_partitioned | 0 | 0 | 27 | 0.15 | heisenbug | counts | race | — |
| integer_sequence | 0 | 1 | 7 | 0.14 | race | judge | race | — |
| condition_variable | 2 | 0 | 8 | 0.14 | leak | judge | leak | — |
| source_location | 0 | 1 | 6 | 0.13 | race | judge | race | — |
| binary_function | 0 | 0 | 16 | 0.13 | heisenbug | counts | race | — |
| for_each_n | 0 | 0 | 16 | 0.13 | heisenbug | counts | heisenbug | — |
| generate_n | 0 | 0 | 15 | 0.13 | heisenbug | counts | race | — |
| regex | 2 | 0 | 6 | 0.13 | leak | judge | leak | — |
| construct_at | 0 | 1 | 5 | 0.13 | race | judge | race | — |
| mdspan | 0 | 2 | 2 | 0.12 | race | judge | race | — |
| set_intersection | 0 | 0 | 13 | 0.12 | heisenbug | counts | race | — |
| reverse_iterator | 0 | 1 | 2 | 0.09 | race | judge | race | — |
| unordered_set | 1 | 0 | 3 | 0.09 | npe | judge | npe | — |
| find_if | 1 | 0 | 3 | 0.09 | leak | judge | leak | — |
| set_difference | 1 | 0 | 3 | 0.09 | race | judge | race | — |
| unordered_map | 0 | 1 | 1 | 0.08 | npe | judge | npe | — |
| string_view | 0 | 1 | 1 | 0.08 | leak | judge | leak | — |
| bitset | 0 | 0 | 4 | 0.07 | leak | judge | leak | — |
| unary_function | 0 | 0 | 4 | 0.07 | race | judge | race | — |
| remove_if | 2 | 0 | 1 | 0.07 | leak | judge | leak | — |
| is_permutation | 0 | 0 | 3 | 0.06 | race | judge | race | — |
| deque | 0 | 0 | 2 | 0.05 | npe | judge | npe | — |
| stable_sort | 0 | 0 | 2 | 0.05 | leak | judge | leak | — |
| prev | 0 | 0 | 2 | 0.05 | leak | judge | leak | — |
| flat_map | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| to_underlying | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| rotate_copy | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| set_union | 0 | 0 | 2 | 0.05 | race | judge | race | — |
| shift_left | 0 | 0 | 2 | 0.05 | heisenbug | judge | heisenbug | — |
| function_ref | 3 | 0 | 0 | 0.05 | race | judge | race | — |
| iostream | 0 | 1 | 0 | 0.04 | npe | judge | npe | — |
| iterator_traits | 0 | 1 | 0 | 0.04 | race | judge | race | — |
| shared_ptr | 0 | 0 | 1 | 0.03 | npe | judge | npe | — |
| initializer_list | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| assume_aligned | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| common_iterator | 0 | 0 | 1 | 0.03 | heisenbug | judge | heisenbug | — |
| next_permutation | 0 | 0 | 1 | 0.03 | leak | judge | leak | — |
| reverse_copy | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| stable_partition | 0 | 0 | 1 | 0.03 | race | judge | race | — |
| unique_ptr ⚠ no evidence | 0 | 0 | 0 | 0.00 | npe | judge | npe | — |
| forward_list ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| multimap ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| auto_ptr ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| reference_wrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| mem_fn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| count_if ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| shared_mutex ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| flat_set ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| valarray | 0 | 0 | 0 | 0.00 | bitflip | pin | race | — |
| stop_token ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| streambuf ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| istream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| ostream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| fstream ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| codecvt ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| allocator_traits ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| allocator_arg_t ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| allocate_at_least ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| inout_ptr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| out_ptr ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pointer_traits ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| raw_storage_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| uses_allocator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| addressof ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| binary_negate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| unary_negate ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bind_back ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| bind_front ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| binder1st ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| binder2nd ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| boyer_moore_searcher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| default_searcher ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| mem_fun_ref ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| not_fn ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| pointer_to_binary_function ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pointer_to_unary_function ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| back_insert_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| front_insert_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| counted_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| default_sentinel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| istream_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| istreambuf_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| ostream_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| ostreambuf_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iter_move ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| iter_swap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| move_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| move_sentinel ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| make_reverse_iterator ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| as_const ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| declval ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| forward_like ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| piecewise_construct ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| adjacent_find ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| copy_backward ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| copy_if ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| copy_n ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| equal_range ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| fill_n ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| find_end ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| find_first_of ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| find_if_not ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| inplace_merge ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_heap_until ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| is_sorted ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| is_sorted_until ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| lexicographical_compare ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| lexicographical_compare_three_way ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| make_heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| max_element ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| min_element ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| minmax_element ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| move_backward ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| nth_element ⚠ no evidence | 0 | 0 | 0 | 0.00 | leak | judge | leak | — |
| partial_sort ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| partial_sort_copy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| partition_copy ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| partition_point ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| pop_heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| prev_permutation ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| push_heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| remove_copy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| remove_copy_if ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| replace_copy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| replace_copy_if ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| replace_if ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| search_n ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| set_symmetric_difference ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| shift_right ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| sort_heap ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| swap_ranges ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| unique_copy ⚠ no evidence | 0 | 0 | 0 | 0.00 | race | judge | race | — |
| is_sufficiently_aligned ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| incrementable_traits ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| rel_ops ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |
| constant_wrapper ⚠ no evidence | 0 | 0 | 0 | 0.00 | heisenbug | judge | heisenbug | — |

Counts vs judgement disagreed by more than 1 tier (judgement used, please review): sort (counts said leak, now off-by-one), mutex (counts said race, now npe), shuffle (counts said heisenbug, now leak), locale (counts said npe, now race), ratio (counts said npe, now race), align (counts said npe, now heisenbug), identity (counts said npe, now race), data (counts said off-by-one, now race), size (counts said npe, now race), generate (counts said off-by-one, now race), includes (counts said npe, now race), sample (counts said npe, now race), runtime_error (counts said race, now npe), projected (counts said npe, now heisenbug)

Your file tier and the scored tier differ by more than one (your file wins; worth a look): none

In the bank file but not scored: none

## cpp-stdlib-name
_Name a C++ standard library component_

Works on my machine:
- [ ] valarray
- [ ] auto_ptr
- [ ] bitset
- [ ] other: 

Bit Flip:
- [ ] boyer_moore_searcher
- [ ] piecewise_construct
- [ ] pointer_to_binary_function
- [ ] raw_storage_iterator
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 30 |
| harvest | done | 3 |
| filter | done | 53 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 35 |
| aliases | done | 37 |
| recall | failed | 122 |
| links | pending |  |
| precision | pending |  |
| search | pending |  |
| report | pending |  |

## Precision sample

19/20 sampled answers are members (95%); 16/20 also have an acceptable tier. Not members: in_place (std::in_place is a real tag object in <utility>, so it is a std:: symbol and counts; but tier Race is too deep? It is obscure-ish; accepted as member.).

## Pipeline report

Generated 2026-12-06 09:19 UTC by scripts/bank/pipeline.py (stages built by pipeline v1). Status stays `draft`: approval is the owner's call.

Needs a human look:
- scripts/bank/plans/cpp-stdlib-name.json was DRAFTED BY AN LLM: the owner may veto or edit it (rerun with --from harvest after editing)
- Bit Flip / Works on my machine are PRELIMINARY (valarray; no Works on my machine): the owner confirms or swaps them (reasons and contenders in the report)

### Gates

| gate | result | detail |
|---|---|---|
| filter kept | PASS | pass A kept 217, pass B kept 224 of 1387 harvested lines |
| obvious coverage | PASS | 55/55 obvious answers accepted |
| head recall | PASS | head 20/24 well-known probe answers playable (83%, bar 80% for claude-sonnet-5-5); all depths 86/129 (67%); 43 Inbox-only, 0 added to the Inbox; misses: inplace_vector, multiset, wstring, basic_string, char_traits, u8string, enable_shared_from_this, owner_less, polymorphic_allocator, scoped_allocator_adaptor, monotonic_buffer_resource, clog ... (design/recall/cpp-stdlib-name-probe.md) |
| link coverage | WARN | 16/239 answers have an article (16 found now) (7%); score.py looks up the rest itself |
| precision | PASS | 19/20 sampled answers are members (95%), 16/20 with acceptable tier |
| answer count | PASS | 239 tiered answers (roadmap admission test: at least 40) |
| overlap with existing categories | PASS | no existing category shares 10% of its answers |
| picks (owner) | PASS | 1 Bit Flip, 0 Works on my machine in the file; approval needs exactly 1 Bit Flip (Works on my machine: none or more): choose from the shortlists below |

### Tiers

| tier | answers | unconfirmed (auto) |
|---|---|---|
| Off-by-one | 5 | 5 |
| Works on my machine | 0 | 0 |
| Null pointer exception | 60 | 60 |
| Memory leak | 45 | 45 |
| Race condition | 78 | 78 |
| Heisenbug | 50 | 50 |
| Bit Flip | 1 | 0 |

Inbox (never accepted in play): 43.

Source gaps (report only, adopting a source is the owner's call): 43 listed answers the bank lacks; 23 proposed sources exist (design/source-audit/cpp-stdlib-name.md).

### Preliminary picks (confirm or swap)

- **Bit Flip: valarray**: cautionary: It was meant for vector-machine-style numeric computing, but its proposers left the committee before standardisation, so its specification was never properly validated and it is widely regarded as an abandoned corner of the library.
- **Works on my machine: none**: No candidate passes all three tests: auto_ptr and bitset are answers tech-literate players type sincerely, and valarray and the other deep cuts have no joke or shibboleth reputation to name.

Contenders:

- Bit Flip: auto_ptr: cautionary: Copying an auto_ptr silently transferred ownership and nulled the source, which made it unsafe in standard containers; it was deprecated in C++11 in favour of unique_ptr and removed in C++17.
- Bit Flip: boyer_moore_searcher: first: It brings the 1977 Boyer-Moore string-search algorithm by Robert Boyer and J Strother Moore into the standard library as a pluggable searcher for std::search.

### Bit Flip / Works on my machine shortlists

Proposed by the filter passes (picks-sheet.py format). Nothing is pinned: choose one of each, pin it in the bank file, then approve.

```
## cpp-stdlib-name
_Name a C++ standard library component_

Works on my machine:
- [ ] valarray
- [ ] auto_ptr
- [ ] bitset
- [ ] other: 

Bit Flip:
- [ ] boyer_moore_searcher
- [ ] piecewise_construct
- [ ] pointer_to_binary_function
- [ ] raw_storage_iterator
- [ ] other: 

```

### Stage timings

| stage | status | seconds |
|---|---|---|
| plan | done | 30 |
| harvest | done | 3 |
| filter | done | 53 |
| compare | done | 0 |
| escalate | done | 8 |
| merge | done | 35 |
| aliases | done | 37 |
| recall | done | 9 |
| links | done | 0 |
| precision | done | 8 |
| search | done | 4 |
| report | running |  |

## Inbox triage

scripts/bank/inbox-triage.py, newest last.

### 2026-12-07 14:56 UTC (Sonnet; precision check 9/10; flagged (stayed in the Inbox): u8string (There is no std::u8string. The real names are std::u8string (a typedef for basic_string<char8_t>) and std::pmr::u8string, so a bare 'u8string' is a plain binding of string, an alias rather than a new entry.))

- Accepted into their suggested tiers as (auto), no source names them (42): inplace_vector, multiset, wstring, basic_string, char_traits, enable_shared_from_this, owner_less, polymorphic_allocator, scoped_allocator_adaptor, monotonic_buffer_resource, clog, ios_base, ostringstream, istringstream, osyncstream, iota, reduce, partial_sum, adjacent_difference, unique_lock, scoped_lock, jthread, promise, packaged_task, atomic_flag, once_flag, monostate, move_only_function, greater, equal_to, logic_error, invalid_argument, bad_weak_ptr, bad_optional_access, bad_variant_access, bad_function_call, nested_exception, chrono::duration, filesystem::path, mt19937, numeric_limits, type_index.
- Folded into an existing answer as an alias (0): none.
- Rejected to design/inbox-rejected/cpp-stdlib-name.md: 0.
- Left for you in the Inbox: 1 (1 unsure, 0 titles to name, 0 clash with a tiered name).

### 2026-12-25 07:48 UTC (Sonnet; its 1 unsure to Opus, which answered 1; precision check 10/10)

- Accepted into their suggested tiers as (auto), no source names them (98): u8string, std::basic_stacktrace, std::bernoulli_distribution, std::boolalpha, std::call_once, std::chrono::duration_cast, std::chrono::hh_mm_ss, std::chrono::high_resolution_clock, std::chrono::milliseconds, std::chrono::seconds, std::chrono::steady_clock, std::chrono::system_clock, std::chrono::time_point, std::chrono::year_month_day, std::chrono::zoned_time, std::conditional, std::copyable_function, std::decay, std::default_random_engine, std::discrete_distribution, std::enable_if, std::endl, std::filesystem::copy_file, std::filesystem::create_directories, std::filesystem::current_path, std::filesystem::directory_entry, std::filesystem::directory_iterator, std::filesystem::exists, std::filesystem::file_size, std::filesystem::filesystem_error, std::filesystem::recursive_directory_iterator, std::filesystem::remove_all, std::fixed, std::flush, std::format_error, std::format_string, std::format_to, std::format_to_n, std::formatted_size, std::formatter, std::from_chars, std::generator, std::getline, std::hex, hive, std::integral_constant, std::invoke_result, std::is_base_of, std::is_integral, std::is_same, std::is_trivially_copyable, std::ispanstream, std::make_format_args, std::mersenne_twister_engine, std::minstd_rand, std::mt19937_64, std::normal_distribution, std::println, std::put_time, std::quoted, std::random_device, std::ranges::subrange, std::ranges::to, std::recursive_mutex, std::regex_match, std::regex_replace, std::remove_reference, std::seed_seq, std::setfill, std::setprecision, std::setw, std::smatch, std::spanstream, std::stacktrace, std::stacktrace_entry, std::stoi, std::timed_mutex, std::to_string, std::true_type, std::underlying_type, std::uniform_int_distribution, std::uniform_real_distribution, std::use_facet, std::vformat, std::views::drop, std::views::filter, std::views::iota, std::views::join, std::views::reverse, std::views::split, std::views::take, std::views::transform, std::views::zip, std::void_t, std::wcout, std::ws, std::pmr::memory_resource, std::system_error.
- Folded into an existing answer as an alias (0): none.
- Proposed as aliases of confirmed lines, left in the Inbox for you to apply (0): none.
- Rejected to design/inbox-rejected/cpp-stdlib-name.md: 1.
- Left for you in the Inbox: 0 (0 unsure, 0 proposed aliases, 0 titles to name, 0 clash with a tiered name, 0 the matcher can't key: none).
