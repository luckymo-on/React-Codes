package com.example.task.controller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.task.entity.MyUser;
import com.example.task.service.MyUserDetailsService;

@RestController
@RequestMapping("/api/v1")
public class MyController {
	@Autowired
	private MyUserDetailsService muds;
	
	@Autowired
	private AuthenticationManager am;

	@GetMapping
	public String home() {
		return "Welcome to home";
	}
	
	@GetMapping("/contact")
	public String contact() {
		return "Contact us";
	}
	
	@PostMapping("/login")
	public String login(@RequestBody MyUser user) {
		//authenticate here....
		Authentication auth = am.authenticate(new UsernamePasswordAuthenticationToken(user.getUsername(), user.getPassword()));
		if(auth.isAuthenticated()) {
			return "Login is successful";
		}else
		{
			return "Failed";
		}
		
	}
	
	@PostMapping("/signup")
	public String signup(@RequestBody MyUser user) {
		System.out.println(user);
		muds.signup(user);
		return "Signup is successful";
	}
	
	
	@GetMapping("/users")
	public List<MyUser> getAllUsers() {
		return muds.read();
	}
}