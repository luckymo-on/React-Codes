package com.example.oAuth;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class OAuthApplication {

	public static void main(String[] args) {
		SpringApplication.run(OAuthApplication.class, args);
	}

}

//u need to get the client secret and id from google cloud.console where gmail api s chosen 
//paste it in application.properties as spring.security.oauth2.client.registration.google.client-id
//and spring.security.oauth2.client.registration.google.client-secret