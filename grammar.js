// A highlighting grammar for Zinc. It knows tokens, declarations and bracket
// nesting. It does not try to group call arguments or operators, which needs
// the compiler's knowledge of each function.
module.exports = grammar({
  name: 'zinc',
  word: $ => $.identifier,
  extras: $ => [/\s/, $.comment],
  rules: {
    source_file: $ => repeat($._item),
    _item: $ => choice(
      $.function_declaration, $.type_declaration, $.block,
      $.string, $.float, $.integer, $.boolean, $.null,
      $.keyword, $.operator, $.primitive_type, $.identifier,
      $.member, '=', ',', '.', '-'),
    comment: _ => token(seq('#', /.*/)),
    block: $ => seq('[', repeat($._item), ']'),
    // `extern fn` and `generic T [...] fn` reach this through their `fn`.
    function_declaration: $ => seq('fn', field('name', $.identifier)),
    type_declaration: $ => seq(field('kind', choice('struct', 'enum')), field('name', $.identifier)),
    member: $ => seq(field('object', $.identifier), repeat1(seq(token.immediate('.'), field('name', alias(token.immediate(/[A-Za-z_][A-Za-z0-9_]*/), $.identifier))))),
    string: $ => seq("'", repeat(choice($.escape_sequence, $.interpolation, $.string_content, token.immediate('['))), token.immediate("'")),
    string_content: _ => token.immediate(prec(1, /[^'\\\[]+/)),
    escape_sequence: _ => token.immediate(/\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4}|.)/),
    interpolation: _ => token.immediate(prec(2, /\[[A-Za-z_][A-Za-z0-9_]*\]/)),
    float: _ => /[0-9]+\.[0-9]+([eE][+-]?[0-9]+)?/,
    integer: _ => /0x[0-9A-Fa-f]+|0b[01]+|[0-9]+/,
    boolean: _ => choice('true', 'false'),
    null: _ => 'null',
    keyword: _ => choice('if', 'else', 'while', 'loop', 'in', 'match', 'is', 'return', 'break',
      'continue', 'generic', 'extern', 'link', 'use', 'only', 'pub', 'as'),
    operator: _ => choice('add', 'sub', 'mul', 'div', 'mod', 'band', 'bor', 'bxor', 'shl', 'shr',
      'eq', 'ne', 'gt', 'lt', 'ge', 'le', 'and', 'or', 'not'),
    primitive_type: _ => choice('int', 'float', 'bool', 'char', 'str', 'bytes', 'ptr', 'arr', 'long'),
    identifier: _ => /[A-Za-z_][A-Za-z0-9_]*/,
  },
});
