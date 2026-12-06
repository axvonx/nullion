# Scope: Name a PHP function
id: php-function · by: claude (draft: the owner may veto any line)

A function with its own page in the php.net manual, from the core or from an extension bundled with PHP. Removed and deprecated functions count (mysql_query, ereg, create_function). Language constructs such as echo or isset do not count, even though players often type them. Functions are named primitives, so a documented alias is its own answer. Class methods, user code and third-party libraries are not functions in this sense.

## Sub-kinds
- string functions: strlen, explode, str_replace, htmlspecialchars, levenshtein, sprintf, trim
- array functions: count, array_map, in_array, array_merge, usort
- math and number functions: abs, round, intdiv, random_int, bcadd, gmp_add
- filesystem and stream functions: file_get_contents, fopen, flock, glob, stream_select
- date and time functions: date, strtotime, mktime, date_default_timezone_set
- variable, type and function-handling functions: var_dump, gettype, is_int, intval, call_user_func
- bundled-extension functions: preg_match, json_encode, mb_strlen, curl_exec, mysqli_query, imagecreate (gd), simplexml_load_string
- removed or deprecated functions: mysql_connect, ereg, split, each, money_format
- documented aliases: sizeof (count), join (implode), is_long (is_int), pos (current)

## In
- Any function with a page in the php.net function reference, in the core or in a bundled extension, in any PHP version.
- Removed functions that the manual still documents (mysql_connect, ereg).
- Procedural functions of an extension (mysqli_connect, curl_init, imagecreatetruecolor).
- Each documented alias, accepted on its own (sizeof, join).
- The bare function name. Trailing parentheses are fine (strlen()).

## Out
- Language constructs: echo, print, isset, empty, unset, include, require, die, exit, list, array. Players commonly type these, but they are not functions. die and exit are constructs too, so die is not accepted as an alias of exit.
- Class methods and magic methods (__construct, __toString, DateTime::format, mysqli::query). The procedural twin (date_format, mysqli_query) is In.
- User-defined functions and anonymous closures.
- Framework and CMS helpers (Laravel's collect, WordPress's wp_enqueue_script).
- Third-party extensions not bundled with PHP and not in the manual (Imagick), and Composer packages.
- Classes, interfaces, constants, operators, php.ini settings and superglobals ($_GET, E_ALL, memory_limit).

## Examples
- off-by-one: strlen, count, explode, implode, substr
- npe: str_replace, in_array, trim, array_merge, json_encode
- leak: htmlspecialchars, preg_match, file_get_contents, mysqli_query, curl_exec
- race: levenshtein, similar_text, array_walk_recursive, flock, mb_strimwidth
- heisenbug: mysql_query, ereg, money_format, create_function, each
