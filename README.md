# tree-sitter-zinc

[Tree-sitter](https://tree-sitter.github.io) grammar for
[Zinc](https://github.com/writezinc/Zinc).

It covers highlighting: tokens, declarations, strings and bracket nesting. It
does not group call arguments or operators, so it is not a full parser.

```sh
tree-sitter generate
tree-sitter test
```

See the [editor setup guide](https://github.com/writezinc/Zinc/blob/main/docs/EDITORS.md).
