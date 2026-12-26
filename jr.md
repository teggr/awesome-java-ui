---
name: jr
status: Active, Open Source
javaVersion: Configurable (Java 25+ for AOT caching)
learningCurve: Easy-Moderate
lastRelease: v1.9.0 (December 2026)
lastReleaseHref: https://github.com/jarrunner/jr/releases
learnMoreText: jr Website
learnMoreHref: https://jarrunner.github.io/
image: images/ui-jr.png
tags:
    - Build Tools
    - Desktop UI
dateAdded: 2026-12-26
---

jr is an open-source native launcher for Java applications that makes an ordinary JAR feel more like a native program. It runs on Windows, macOS, and Linux, locating a suitable Java installation or offering to download Eclipse Temurin when one is missing. Java requirements and JVM options can be configured per application. On Java 25 and newer, jr can maintain an AOT cache to improve subsequent startup times. The companion jr-maven-plugin creates application-specific launchers with embedded configuration; Windows executables can include an icon and version, while macOS GUI applications can use an app bundle. Configured launchers can also check for and install application updates. jr itself is written in Java and compiled to native code using TeaVM. It is useful for distributing desktop or command-line Java applications without requiring users to locate Java manually. Platform-specific features and requirements still apply; for example, Linux builds require glibc rather than musl.

## Code Example

```shell
# Run an existing JAR with an installed jr launcher.
jr -Xjr:java.version=21+ myapp.jar
```
