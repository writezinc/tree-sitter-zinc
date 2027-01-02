(identifier) @variable
(comment) @comment
(string) @string
(escape_sequence) @constant.character.escape
(interpolation) @variable
(integer) @constant.numeric.integer
(float) @constant.numeric.float
(boolean) @constant.builtin.boolean
(null) @constant.builtin
(keyword) @keyword
(operator) @keyword.operator
(primitive_type) @type.builtin
"fn" @keyword.function
"struct" @keyword.storage.type
"enum" @keyword.storage.type
(function_declaration name: (identifier) @function)
(type_declaration name: (identifier) @type)
(member name: (identifier) @variable.other.member)
["[" "]"] @punctuation.bracket
["," "."] @punctuation.delimiter
["=" "-"] @operator
; `temp [ ... ]` frees the strings made inside it.
((identifier) @keyword . (block) (#eq? @keyword "temp"))
