# Scoring: cpp-stdlib-name (Name a C++ standard library component)

238 answers (Bit Flip and Works on my machine left out); 34 routed to Haiku (Jev confidence < 0.4). Head: familiarity >= {'off-by-one': 4.4, 'npe': 2.0}. Tail by evidence: strong (5000, 30, None), some (1500, 10, 20) (clicks/month, Stack Exchange questions, distro families); Hacker News people {'strong': 99, 'some': 18}.

| tier | new | bank today | of the new, confirmed lines that disagree |
|---|---|---|---|
| off-by-one | 18 (8%) | 5 | 0 |
| npe | 84 (35%) | 60 | 0 |
| leak | 16 (7%) | 45 | 0 |
| race | 7 (3%) | 78 | 0 |
| heisenbug | 113 (47%) | 50 | 0 |

Same tier as today: 103/238 (43%).

## Off-by-one (18)

string 5.9 [298c 1201q 0f 0s 0p], vector 5.7 [0c 2987q 7f 0s 0p], cout 5.5 [0c 1832q 0f 0s 0p], cin 5.2 [0c 0q 0f 0s 0p], sort 5.1 [174c 0q 0f 0s 0p], iostream 5.0 [0c 2529q 0f 0s 0p], priority_queue 5.0* [3256c 2628q 0f 0s 0p], deque 5.0* [1622c 1009q 0f 0s 0p], move 5.0* [0c 140q 0f 0s 0p], cerr 5.0* [0c 0q 0f 0s 0p], ifstream 5.0* [0c 2151q 0f 0s 0p], ofstream 5.0* [0c 1010q 0f 0s 0p], stringstream 5.0* [0c 1189q 0f 0s 0p], map 5.0 [2198c 3271q 3f 0s 0p], set 4.5 [946c 304q 0f 0s 0p], swap 4.5 [0c 0q 1f 0s 0p], exception 4.5 [1912c 0q 0f 0s 0p], unordered_map 4.4 [0c 1589q 0f 0s 0p]

## Null pointer exception (84)

stack 4.4 [5121c 10q 0f 0s 0p], iterator 4.4 [668c 14604q 0f 0s 0p], unique_ptr 4.3 [0c 2219q 0f 0s 0p], queue 4.3 [2371c 0q 1f 0s 0p], find 4.2 [0c 0q 0f 0s 0p], pair 4.1 [0c 780q 0f 0s 0p], function 4.1 [0c 864q 0f 0s 0p], shared_ptr 4.1 [0c 3360q 0f 0s 0p], list 4.1 [945c 19887q 0f 0s 0p], array 4.1 [0c 439q 0f 0s 0p], optional 4.0* [0c 187q 0f 0s 0p], reverse 4.0* [0c 0q 0f 0s 0p], min 4.0* [0c 0q 0f 0s 0p], max 4.0* [0c 0q 0f 0s 0p], count 4.0* [0c 0q 0f 0s 0p], format 4.0* [0c 0q 0f 0s 0p], copy 4.0* [0c 17q 1f 0s 0p], string_view 4.0* [0c 227q 0f 0s 0p], ostream 4.0* [0c 765q 0f 0s 0p], fstream 4.0* [0c 2856q 0f 0s 0p], size 4.0* [0c 0q 0f 0s 0p], unordered_set 4.0 [0c 451q 0f 0s 0p], thread 3.7 [0c 604q 0f 0s 0p], mutex 3.5 [2646c 4734q 0f 0s 0p], find_if 3.2 [0c 0q 0f 0s 0p], istream 3.0 [0c 700q 1f 0s 0p], forward 3.0* [0c 0q 0f 0s 0p], unique 3.0* [0c 0q 0f 0s 0p], remove 3.0* [0c 0q 0f 0s 0p], out_of_range 3.0* [0c 0q 0f 0s 0p], regex 3.0* [0c 266008q 1f 0s 0p], hash 3.0* [0c 0q 3f 0s 0p], shuffle 3.0* [0c 0q 2f 0s 0p], binary_search 3.0* [0c 3004q 0f 0s 0p], max_element 3.0 [0c 0q 0f 0s 0p], accumulate 2.9 [0c 0q 0f 0s 0p], min_element 2.9 [0c 0q 0f 0s 0p], tuple 2.9 [6536c 12048q 2f 0s 0p], runtime_error 2.9 [0c 9882q 0f 0s 0p], for_each 2.9 [0c 25753q 0f 0s 0p], transform 2.8 [0c 0q 0f 0s 0p], lower_bound 2.8 [0c 215q 0f 0s 0p], make_unique 2.8 [0c 0q 0f 0s 0p], bitset 2.8 [0c 755q 2f 0s 0p], remove_if 2.8 [0c 198q 0f 0s 0p], make_shared 2.7 [0c 139q 0f 0s 0p], complex 2.7 [0c 0q 0f 0s 0p], count_if 2.7 [0c 2047q 0f 0s 0p], minmax 2.6 [0c 283q 0f 0s 0p], bad_alloc 2.6 [0c 266q 0f 0s 0p], future 2.6 [0c 64q 0f 0s 0p], stable_sort 2.6 [0c 69q 0f 0s 0p], advance 2.6 [0c 0q 0f 0s 0p], lock_guard 2.6 [0c 15q 0f 0s 0p], atomic 2.6 [0c 646q 1f 0s 0p], merge 2.6 [0c 0q 0f 0s 0p], upper_bound 2.6 [0c 136q 0f 0s 0p], fill 2.5 [0c 0q 0f 0s 0p], ios 2.5 [0c 0q 0f 0s 0p], weak_ptr 2.5 [0c 264q 0f 0s 0p] ...

## Memory leak (16)

forward_list 1.8 [0c 70q 0f 0s 0p], auto_ptr 1.7 [118c 197q 0f 0s 0p], set_union 1.6 [0c 91q 0f 0s 0p], set_intersection 1.6 [0c 280q 0f 0s 0p], addressof 1.5 [0c 96q 0f 0s 0p], set_difference 1.5 [0c 204q 0f 0s 0p], istream_iterator 1.4 [0c 129q 0f 0s 0p], in_place 1.4 [0c 393q 1f 0s 0p], reference_wrapper 1.4 [0c 113q 0f 0s 0p], streambuf 1.3 [0c 153q 0f 0s 0p], flat_map 1.2 [0c 547q 0f 0s 0p], iterator_traits 1.2 [0c 43q 0f 0s 0p], counting_semaphore 1.1 [5413c 4q 0f 0s 0p], includes 1.0* [0c 9796q 0f 0s 0p], declval 1.0 [0c 32q 0f 0s 0p], codecvt 0.8 [0c 48q 0f 0s 0p]

## Race condition (7)

equal_range 1.9 [0c 25q 0f 0s 0p], nth_element 1.9 [0c 27q 0f 0s 0p], partial_sort 1.9 [0c 16q 0f 0s 0p], mdspan 1.0 [0c 11q 8f 0s 0p], binder2nd 0.9 [0c 17q 0f 0s 0p], partition_copy 0.9 [0c 26q 0f 0s 0p], unary_function 0.8 [0c 24q 0f 0s 0p]

## Heisenbug (113)

copy_if 1.9 [0c 0q 0f 0s 0p], rotate 1.9 [0c 0q 1f 0s 0p], copy_backward 1.9 [0c 0q 0f 0s 0p], minmax_element 1.9 [0c 0q 0f 0s 0p], expected 1.9 [0c 0q 0f 0s 0p], pop_heap 1.9 [0c 0q 0f 0s 0p], any_of 1.9 [0c 7q 0f 0s 0p], replace 1.8 [0c 0q 3f 0s 0p], replace_if 1.8 [0c 0q 0f 0s 0p], make_heap 1.7 [0c 0q 0f 0s 0p], align 1.7 [0c 0q 0f 0s 0p], copy_n 1.7 [0c 0q 0f 0s 0p], latch 1.7 [0c 0q 1f 0s 0p], prev_permutation 1.7 [0c 0q 0f 0s 0p], swap_ranges 1.7 [0c 0q 0f 0s 0p], fill_n 1.7 [0c 0q 0f 0s 0p], sort_heap 1.7 [0c 0q 0f 0s 0p], stable_partition 1.7 [0c 0q 0f 0s 0p], push_heap 1.6 [0c 0q 0f 0s 0p], iter_swap 1.6 [0c 0q 0f 0s 0p], shared_mutex 1.6 [0c 0q 0f 0s 0p], back_insert_iterator 1.6 [0c 0q 0f 0s 0p], print 1.6 [0c 0q 0f 0s 0p], inplace_merge 1.5 [0c 0q 0f 0s 0p], is_permutation 1.5 [0c 0q 0f 0s 0p], barrier 1.5 [472c 0q 18f 0s 0p], none_of 1.5 [0c 0q 0f 0s 0p], find_if_not 1.5 [0c 0q 0f 0s 0p], empty 1.5 [0c 0q 12f 0s 0p], is_heap 1.5 [0c 0q 0f 0s 0p], move_iterator 1.4 [0c 0q 0f 0s 0p], any 1.4 [0c 0q 0f 0s 0p], mismatch 1.4 [0c 0q 0f 0s 0p], remove_copy 1.4 [0c 0q 0f 0s 0p], find_first_of 1.3 [0c 0q 0f 0s 0p], for_each_n 1.3 [0c 0q 0f 0s 0p], generate_n 1.3 [0c 0q 0f 0s 0p], adjacent_find 1.3 [0c 0q 0f 0s 0p], remove_copy_if 1.3 [0c 0q 0f 0s 0p], source_location 1.3 [0c 0q 1f 0s 0p], bind_front 1.3 [0c 3q 0f 0s 0p], partition_point 1.3 [0c 0q 0f 0s 0p], as_const 1.2 [0c 0q 0f 0s 0p], prev 1.2 [0c 0q 0f 0s 0p], function_ref 1.2 [0c 0q 0f 0s 0p], ostream_iterator 1.2 [0c 0q 0f 0s 0p], lexicographical_compare 1.2 [0c 0q 0f 0s 0p], insert_iterator 1.2 [0c 8q 0f 0s 0p], destroy 1.2 [0c 0q 2f 0s 0p], move_backward 1.2 [0c 0q 0f 0s 0p], identity 1.2 [0c 0q 6f 0s 0p], unique_copy 1.1 [0c 0q 0f 0s 0p], not_fn 1.1 [0c 0q 0f 0s 0p], shift_right 1.1 [0c 0q 0f 0s 0p], forward_like 1.1 [0c 0q 0f 0s 0p], unreachable_sentinel 1.1 [0c 0q 0f 0s 0p], is_sorted_until 1.1 [0c 0q 0f 0s 0p], ratio 1.1 [0c 0q 0f 0s 0p], reverse_copy 1.1 [0c 0q 0f 0s 0p], shift_left 1.1 [0c 0q 0f 0s 0p] ...

`*` = Haiku's level (Jev's confidence was low); `^` = lifted into Null pointer exception by evidence {'clicks': 30000, 'se': 1000, 'stars': 20000}. [clicks/month, Stack Exchange questions, distro families, GitHub stars, Hacker News people]
