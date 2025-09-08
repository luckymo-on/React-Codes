package com.example.APIGateway.config;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class MyConfiguration {
	@Bean
	public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
	    return builder.routes()
				.route("r1",r->r.host("**localhost:5000")
						.and()
						.path("/customer")
						.uri("http://localhost:8080"))
						 .route("r2", r -> r.host("**localhost:5000")
						  	        .and()
						  	        .path("/order")
						  	        .uri("http://localhost:8081"))
						      .route("r3", r -> r.host("**localhost:5000")
						  	        .and()
						  	        .path("/product")
						  	        .uri("http://localhost:8082"))
						     
						    .build();
						}
					}

