package com.example.circuit_breaker;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.context.annotation.Bean;
import org.springframework.web.client.RestTemplate;

@SpringBootApplication
public class CircuitBreakerApplication {
	
	@Bean
	@LoadBalanced
	public RestTemplate rt() { 
		return new RestTemplate();
	}

	public static void main(String[] args) {
		SpringApplication.run(CircuitBreakerApplication.class, args);
	}

}
//localhost 5005
//stop running the order service at 8081 to get fallback msg