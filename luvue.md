---
name: luvue
status: Active
javaVersion: 21+
learningCurve: Moderate
lastRelease: v2.0 (September 2026)
lastReleaseHref: https://github.com/luvml/luvue/releases
learnMoreText: luvue GitHub
learnMoreHref: https://github.com/luvml/luvue
image: images/ui-luvue.png
tags:
    - Web UI
    - Template Engine
dateAdded: 2026-12-27
---

luvue extends [luvml](https://github.com/luvml/luvml), a Java HTML DSL, with Vue.js directives, bindings, and event attributes. Java code builds the template on the server, while Vue evaluates the expressions and handles interaction in the browser. The DSL gives developers Java compiler checks and IDE completion for markup structure and luvue's attribute methods, while Vue expressions remain strings and are not checked by Java.

The library supports conditional and list rendering, two-way form binding, dynamic attributes and classes, and event handlers. Its namespaced Java methods map Vue syntax such as `v-model`, `v-for`, `:key`, and `@click` to HTML attributes. luvue is a focused template library rather than a complete web framework, so applications still need to provide and initialize Vue on the client. It requires JDK 21 or newer. For the README examples with luvue 2.0, declare luvml 2.7 explicitly; otherwise Maven resolves luvml 2.0 transitively. It suits Java developers who want to author Vue templates with a type-safe Java DSL while retaining Vue's browser-side runtime.

## Code Example

```java
import static luvml.A.*;
import static luvml.E.*;
import static luvue.VA.*;

var todoList = div(id("app"),
    input(vModel("newTodo"), vOn("keyup.enter", "addTodo")),
    ul(
        li(
            vFor("todo in todos"),
            v$key("todo.id"),
            vClick("toggleTodo(todo)"),
            v$class("{ completed: todo.done }"),
            text("{{ todo.text }}")
        )
    )
);
```
