---
name: Harmonia
status: Active, Pre-1.0
javaVersion: 17+
learningCurve: Easy-Moderate
lastRelease: v0.6.0 (December 2026)
lastReleaseHref: https://github.com/marccollin/harmonia/releases
learnMoreText: Harmonia GitHub
learnMoreHref: https://github.com/marccollin/harmonia
image: images/ui-harmonia.png
tags:
    - Template Engine
    - Web UI
dateAdded: 2026-12-31
---

Harmonia is a server-side, component-based HTML template engine for Java with build-time type checking and a Thymeleaf-style syntax. Components declare typed parameters as Java records, keep their markup in plain HTML files, and accept caller content through named slots, borrowing composition ideas from Angular and React without a client-side lifecycle. An annotation processor and a Gradle or Maven plugin validate component calls, model properties, and required parameters before templates reach production. The framework-neutral runtime offers Spring Boot, Quarkus, and Micronaut adapters, and renders full pages or individual fragments for HTMX-style updates. It is a young, Apache 2.0 licensed project whose API may change before 1.0, and existing Thymeleaf templates need migration rather than working unchanged. It suits teams wanting type-safe, reusable server-rendered components.

## Code Example

```java
import dev.harmonia.api.Component;
import dev.harmonia.api.Parameter;

@Component(name = "greeting-card", template = "components/greeting-card.html")
public record GreetingCard(@Parameter String name) {
}

// src/main/resources/components/greeting-card.html
// <section class="card">
//   <h2>Hello <span comp:text="${name}">visitor</span></h2>
//   <comp:slot name="default">Welcome!</comp:slot>
// </section>

// Use it from another template:
// <comp:greeting-card name="Ada">
//   <p>Thanks for trying Harmonia.</p>
// </comp:greeting-card>
```
