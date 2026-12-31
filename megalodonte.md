---
name: Megalodonte
status: Active, Early Development
javaVersion: 25+
learningCurve: Moderate
lastRelease: 0.0.4
lastReleaseHref: https://github.com/eliezer-dev-software-enginner/megalodonte-base-desktop/tags
learnMoreText: Megalodonte GitHub
learnMoreHref: https://github.com/eliezer-dev-software-enginner/megalodonte-base-desktop
image: images/ui-megalodonte.png
tags:
    - Desktop UI
dateAdded: 2026-12-31
---

Megalodonte is a lightweight, MIT-licensed framework for building JavaFX desktop applications with a React-inspired architecture. The base desktop library provides the application host, startup lifecycle, screen and route contracts, theme integration, centralized error reporting, and asynchronous utilities, including a lifecycle-bound `Scope` that cancels background work when its screen is destroyed. It is one module of a wider ecosystem: components, routing, themes, a project-generating CLI, and packaging tools live in separate repositories. The CLI also offers a development mode with live reload, applying compatible method changes to a running application and restarting it for structural ones. Megalodonte suits developers who want a component-oriented, code-first way to structure JavaFX applications. It is a young project that requires Java 25 and is distributed through JitPack, and its APIs may still change between releases, so check version compatibility across the ecosystem modules before adopting it.

## Code Example

```java
// Gradle: repositories { mavenCentral(); maven { url = uri("https://jitpack.io") } }
// implementation("com.github.eliezer-dev-software-enginner:megalodonte-base:0.0.4")
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.layout.StackPane;
import megalodonte.application.MegalodonteApp;

public class HelloMegalodonte {
    public static void main(String[] args) {
        MegalodonteApp.run(context -> {
            var button = new Button("Say hello");
            button.setOnAction(e -> button.setText("Hello, Megalodonte!"));

            var stage = context.javafxStage();
            stage.setTitle("My App");
            stage.setScene(new Scene(new StackPane(button), 400, 250));
            stage.show();
        });
    }
}
```
