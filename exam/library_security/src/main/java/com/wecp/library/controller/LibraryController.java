package com.wecp.library.controller;

import com.wecp.library.controller.exception.UserNotSubscribedException;
import com.wecp.library.domain.Issue;
import com.wecp.library.domain.User;
import com.wecp.library.repository.IssueRepository;
import com.wecp.library.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

/**
 * REST controller for managing library system process
 */
@RestController
@RequestMapping("/api/v1")
public class LibraryController {

    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * {@code POST  /issueBook} : Create a new issue.
     *
     * @param issue the issue to create.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body
     * the user, or if does not exist, return with status "noContent".
     * If user is not subscribed, throw {@link UserNotSubscribedException}
     */
    @PostMapping("/issue-book")
    public ResponseEntity<Issue> issueBook(@RequestBody Issue issue) {
        User user = issue.getUser();
        if(userRepository.findById(user.getId()).isEmpty()){
            return ResponseEntity.noContent().build();
        }
        if(!user.getSubscribed()){
            throw new UserNotSubscribedException();
        }
        return ResponseEntity.ok().body(issueRepository.save(issue));
    }

    /**
     * {@code POST  /user} : Create a new user.
     *
     * @param user the user to create.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the new user
     */
    @PostMapping("/user")
    public ResponseEntity<User> createUser(@RequestBody User user) {
        return new ResponseEntity<>(userRepository.save(user), HttpStatus.OK);
    }

    /**
     * {@code GET  /renew-user-subscription/:id} :  Send userId, set user subscription to true
     *
     * @param id the id of the user to renew subscription.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body
     * the user, or if does not exist, return with status "noContent".
     */
    @GetMapping("renew-user-subscription/{id}")
    public ResponseEntity<User> renewUserSubscription(@PathVariable Long id) {
        Optional<User> userOpt = userRepository.findById(id);
        User user = userOpt.get();
        if(!userOpt.isPresent()){
            return ResponseEntity.noContent().build();
           // return new ResposeEntity<>(HttpStatus.No_content)
        } else {
            user.setSubscribed(true);
        }
        return ResponseEntity.ok().body(userRepository.save(user));
    }
}



///for calculating fine
//
//@PostMapping("/depositBook")
//public Mono<Integer> depositBook(@RequestBody Issue issue) {
//
//    long daysBetween= ChronoUnit.DAYS.between(issue.getIssueDate(), issue.getReturnDate());
//    if(daysBetween>issue.getPeriod()){
//        return Mono.just(10);
//   }
//   else{
//    return Mono.just(0);
//   }
//}




//
///**
// * {@code POST  /issueBook} : Create a new issue.
// *
// * @param issue the issue to create.
// * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the new issue.
// * throw {@link BookNotAvailableException} if the wanted books quantity is zero
// */
//@PostMapping("/issueBook")
//public ResponseEntity<Issue> issueBook(@RequestBody Issue issue) {
//    if(issue.getBook().getQuantity()==0){
//        throw new BookNotAvailableException();
//    }
//    else{
//    return new ResponseEntity<>(issueRepository.save(issue),HttpStatus.OK);
//    }
//}
