package com.wecp.w3day5task1.service;


import com.wecp.w3day5task1.entity.User;
import com.wecp.w3day5task1.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
       
    	Optional<User> optionalUser = userRepository.findByUsername(username);
    	if (!optionalUser.isPresent()) {
    	    throw new UsernameNotFoundException("username not found");
    	}
    	User user = optionalUser.get();
    	
    	//User user=userRepository.findByUsername(username).orElseThrow(()-> new UsernameNotFoundException("username not found"));
        
        // String[] rolesArray=user.getRoles().split(",");
//        List<SimpleGrantedAuthority> authorities=Arrays.stream(user.getRoles().split(","))
//            .map(role -> new SimpleGrantedAuthority(role.trim()))
//            .collect(Collectors.toList());
        //above three lines can also be written as
        String[] roles = user.getRoles().split(",");
        List<SimpleGrantedAuthority> authorities = new ArrayList<>();

        
        for (String role : roles) {
        	String rol="ROLE_"+role;
            authorities.add(new SimpleGrantedAuthority(rol.trim()));
        }
        
        return new org.springframework.security.core.userdetails.User(
            user.getUsername(),
            user.getPassword(),
            authorities // Collections.singletonList(new SimpleGrantedAuthority(user.getRoles()))
        );
        // method to load a user by its username

    }
}
//@Service
//public class CustomUserDetailsService implements UserDetailsService {
//
//    @Autowired
//    private UserRepository userRepository;
//
//    @Override
//    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
//        Optional<User> optionalUser = userRepository.findByUsername(username);
//        if (!optionalUser.isPresent()) {
//            throw new UsernameNotFoundException("User not found");
//        }
//
//        User user = optionalUser.get();
//        return new org.springframework.security.core.userdetails.User(
//                user.getUsername(),
//                user.getPassword(),
//                AuthorityUtils.commaSeparatedStringToAuthorityList("ROLE_" + user.getRoles())
//        );
//    }
}
