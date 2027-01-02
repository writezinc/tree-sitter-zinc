(identifier) @variable
(comment) @comment
(string) @string
(escape_sequence) @string.escape
(interpolation) @variable
(integer) @number
(float) @number.float
(boolean) @boolean
(null) @constant.builtin
(keyword) @keyword
(operator) @keyword.operator
(primitive_type) @type.builtin
"fn" @keyword.function
"struct" @keyword.type
"enum" @keyword.type
(function_declaration name: (identifier) @function)
(type_declaration name: (identifier) @type)
(member name: (identifier) @property)
["[" "]"] @punctuation.bracket
["," "."] @punctuation.delimiter
["=" "-"] @operator
; `temp [ ... ]` frees the strings made inside it.
((identifier) @keyword . (block) (#eq? @keyword "temp"))
