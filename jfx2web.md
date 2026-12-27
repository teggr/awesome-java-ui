---
name: jfx2web
status: Experimental
javaVersion: 25+
learningCurve: Moderate
lastRelease: 0.1-SNAPSHOT (no release yet)
learnMoreText: jfx2web Website
learnMoreHref: https://jfx2web.github.io/
image: images/ui-jfx2web.png
tags:
    - Desktop UI
    - Web UI
    - Compiler/Transpiler
---

jfx2web brings JavaFX controls and their visual style to browser pages. Applications are written in Java with JavaFX names, properties, and bindings, then compiled to JavaScript with TeaVM. Instead of drawing controls on a canvas or running a JVM on a server, jfx2web renders them as regular HTML and CSS, which can be selected, searched, and mixed with other web content. Its goal is a focused subset of JavaFX rather than a complete port: the project includes controls, tables, graphics, charts, and media, and reports that 128 of JavaFX's 136 Ensemble samples run. The project is young, currently at snapshot version 0.1, and tested only in Chrome; 3D and FXML are not supported. Building a web app also requires TeaVM and the project's Maven snapshot repository. jfx2web is worth exploring when a JavaFX developer wants to reuse familiar UI patterns in a browser, but its limited API and early maturity should be considered before choosing it for production.

## Code Example

```java
import javafx.application.Application;
import javafx.scene.Scene;
import javafx.scene.control.Button;
import javafx.scene.control.Label;
import javafx.scene.layout.VBox;
import javafx.stage.Stage;

public class HelloButton extends Application {
    public static void main(String[] args) {
        launch(args);
    }

    @Override
    public void start(Stage stage) {
        var button = new Button("Say hello");
        var label = new Label();
        button.setOnAction(event -> label.setText("Hello, world!"));
        stage.setScene(new Scene(new VBox(10, button, label), 300, 100));
        stage.show();
    }
}
```
