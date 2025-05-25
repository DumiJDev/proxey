package io.dumijdev.proxey.models;

import lombok.Data;

@Data
public class Nginx {
  private boolean isRunning;
  private String path;
  private String configPath;
}
