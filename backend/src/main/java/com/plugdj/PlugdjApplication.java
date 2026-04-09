package com.plugdj;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties
public class PlugdjApplication {
    public static void main(String[] args) {
        SpringApplication.run(PlugdjApplication.class, args);
    }
}
