---
name: MobileFX
status: Experimental, Pre-release
javaVersion: 25
learningCurve: Moderate-Steep
lastRelease: Unreleased (0.1.0 planned)
learnMoreText: MobileFX GitHub
learnMoreHref: https://github.com/HebiRobotics/mobilefx
image: images/ui-mobilefx.png
tags:
    - Mobile UI
    - UI Components
dateAdded: 2026-12-31
---

MobileFX is a JavaFX library for building Android and iOS apps in Java with GraalVM Native Image. Its JavaFX-rendered controls use Material and Cupertino styles, including platform-inspired skins and animations, so the same interface can adapt to either platform. A mobile root container, tabbed shell, pages, and overlays provide an application structure, while integrations cover native text input, camera, maps, and platform services. Controls can also run on a desktop JVM for development and kiosk use.

The project is pre-release: version 0.1.0 is planned but has not been published, and APIs may change. The documented mobile toolchain uses Java 25 and specific JavaFX and GraalVM versions; Android builds require Linux x86-64 or Docker, while iOS builds require Apple Silicon. Screen-reader support is still being developed, and developers must handle platform packaging and signing. MobileFX is worth exploring for teams familiar with JavaFX that want to share a mobile UI across platforms and can accommodate an evolving toolchain.

## Code Example

```java
import javafx.scene.control.Button;
import us.hebi.mobilefx.controls.Icons;
import us.hebi.mobilefx.controls.MobileRoot;
import us.hebi.mobilefx.controls.Page;
import us.hebi.mobilefx.controls.Shell;
import us.hebi.mobilefx.host.MobileApplication;
import us.hebi.mobilefx.host.MobileFxLauncher;

public class HelloMobileFX implements MobileApplication {
    public static void main(String[] args) {
        MobileFxLauncher.launch(new HelloMobileFX(), args);
    }

    @Override
    public void start(MobileRoot root) {
        var button = new Button("Say hello");
        button.setOnAction(event -> button.setText("Hello, MobileFX!"));
        var shell = new Shell();
        shell.addTab("Home", Icons.HOME, new Page("Welcome", button));
        root.setContent(shell);
    }
}
```
