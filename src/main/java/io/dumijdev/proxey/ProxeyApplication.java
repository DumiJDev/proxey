package io.dumijdev.proxey;

import com.vaadin.flow.component.page.AppShellConfigurator;
import com.vaadin.flow.theme.Theme;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@Theme("proxy")
@SpringBootApplication
public class ProxeyApplication implements AppShellConfigurator {

  public static void main(String[] args) {
    SpringApplication.run(ProxeyApplication.class, args);
  }

}
