---
name: Goldberry
status: Active
javaVersion: 25+
learningCurve: Moderate
lastRelease: 2026.3 (November 2026)
lastReleaseHref: https://github.com/DigitalSmile/goldberry/releases/tag/v2026.3
learnMoreText: Goldberry GitHub
learnMoreHref: https://github.com/DigitalSmile/goldberry
image: images/ui-goldberry.png
tags:
    - Desktop UI
    - UI Components
dateAdded: 2026-12-31
---

Goldberry is an open-source desktop UI toolkit for Java 25 and later. Applications can construct declarative widget trees in Java or describe them in KDL markup, with live reloading of markup and stylesheets. Its layout and styling facilities include flexbox, a CSS subset, custom properties, transitions, and built-in light and dark themes. The widget catalogue covers controls, forms, tables, trees, menus, dialogs, and charts. Offscreen testing supports input simulation and comparisons against reference images without a display.

Goldberry draws its own interface and uses Java's Foreign Function & Memory API to access native libraries rather than wrapping platform widgets. Published native classifiers support Linux on x64 and ARM64, Windows on x64, and macOS on Apple silicon. Optional modules add Markdown and HTML views, media playback, SVG, GPU rendering, and camera and microphone capture. Apache 2.0 licensing and GraalVM native-image support make it an option for cross-platform desktop tools, though deployment requires platform-specific native libraries and system dependencies.

## Code Example

Add the Goldberry toolkit and the native classifier for your platform. Enable native access with `--enable-native-access=ALL-UNNAMED` when running on the classpath; macOS also requires `-XstartOnFirstThread`.

```java
import java.util.List;
import dev.goldberry.Application;
import dev.goldberry.Goldberry;
import dev.goldberry.css.Stylesheet;
import dev.goldberry.css.Theme;
import dev.goldberry.widget.Widget;
import dev.goldberry.widgets.Controls;
import dev.goldberry.widgets.controls.button.Button;
import dev.goldberry.widgets.core.Column;
import dev.goldberry.widgets.text.Text;

public final class Hello implements Application {
    @Override public Widget root() {
        return new Column(
            new Text("Hello, Goldberry"),
            new Button("Close", Goldberry::stop)
        );
    }

    @Override public List<Stylesheet> stylesheets() {
        return Controls.stylesheets(Theme.NORD_DARK);
    }

    public static void main(String[] args) {
        Goldberry.launch(new Hello(), args);
    }
}
```

Screenshot source: [Goldberry's official showcase](https://goldberry.dev/assets/shots/charts.webp).
