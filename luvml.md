---
name: luvml
status: Active
javaVersion: 21+
learningCurve: Easy
lastRelease: v2.8 (December 2026)
lastReleaseHref: https://github.com/luvml/luvml/tags
learnMoreText: luvml GitHub
learnMoreHref: https://github.com/luvml/luvml
image: images/ui-luvml.png
tags:
    - Web UI
dateAdded: 2026-12-31
---

luvml is a type-safe, fluent Java DSL for generating HTML and XHTML, where the Java code closely mirrors the markup it produces. Elements and attributes are ordinary functions, so misspelled names fail at compile time and IDE features such as find-all-references and renaming apply to your views. There is no template language to learn: loops, conditions and reusable components are plain Java, and text is escaped by default when rendered. Apart from its own small foundation modules, luvml has no dependencies, and it streams output directly rather than concatenating strings. Related projects extend the approach to CSS (luvs), Vue.js directives (luvue), jsoup parsing (luvml-jsoup) and in-browser views compiled with TeaVM (luvtea). It suits developers who want server-rendered HTML written entirely in Java. It is a young project with a small community and requires JDK 21 or later, so evaluate its maturity against established libraries such as j2html.

## Code Example

```java
import luvml.o.HtmlRenderer;

import static luvml.A.*;
import static luvml.D.*;
import static luvml.E.*;
import static luvml.Frags.*;

public class HelloLuvml {
    public static void main(String[] args) {
        var page = frags(html5(),
            html(
                head(meta(charset("UTF-8")), title("Hello")),
                body(
                    div(id("app"),
                        h1("Hello World"),
                        p("Built with ", strong("luvml"), ".")))));

        System.out.println(HtmlRenderer.asString(page));
    }
}
```
