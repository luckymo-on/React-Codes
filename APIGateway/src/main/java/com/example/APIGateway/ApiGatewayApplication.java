package com.example.APIGateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class ApiGatewayApplication {

	public static void main(String[] args) {
		SpringApplication.run(ApiGatewayApplication.class, args);
	}
	
	/*if u want u can put this here instead of creating a seperate config file if u do creeate config 
	 * it must be a subpackage of base file ie this one
	 * @Bean public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
	 * return builder.routes() .route("r1",r->r.host("**localhost:5000") .and()
	 * .path("/customer") .uri("http://localhost:8080")) .route("r2", r ->
	 * r.host("**localhost:5000") .and() .path("/order")
	 * .uri("http://localhost:8081")) .route("r3", r -> r.host("**localhost:5000")
	 * .and() .path("/product") .uri("http://localhost:8082"))
	 * 
	 * .build(); }
	 */
			}

