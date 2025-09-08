package com.example.task2;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController //u can do this instead pf creating a controller when the program is simple
@RequestMapping("/product")
//@RequestMapping("/customer")  //for api gateway

public class Task2_customer {

	public static void main(String[] args) {
		SpringApplication.run(Task2_customer.class, args);
	}
	
	@GetMapping
	public String display() {
		return "This is customer service";
	}

}