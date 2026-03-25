package com.trackwise.trackwise.controller;

import com.trackwise.trackwise.entity.Expense;
import com.trackwise.trackwise.entity.User;
import com.trackwise.trackwise.repository.ExpenseRepository;
import com.trackwise.trackwise.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/expenses")
public class ExpenseController {

    private final ExpenseRepository expenseRepository;
    private final UserRepository userRepository;

    public ExpenseController(ExpenseRepository expenseRepository, UserRepository userRepository) {
        this.expenseRepository = expenseRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public List<Expense> getAllExpenses() {
        return expenseRepository.findByUser(getCurrentUser());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Expense> getExpenseById(@PathVariable Integer id) {
        User currentUser = getCurrentUser();
        return expenseRepository.findById(id)
                .filter(e -> e.getUser().getId().equals(currentUser.getId()))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(403).build());
    }

    @PostMapping
    public Expense createExpense(@RequestBody Expense expense) {
        expense.setUser(getCurrentUser());
        return expenseRepository.save(expense);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Expense> updateExpense(@PathVariable Integer id, @RequestBody Expense expenseDetails) {
        User currentUser = getCurrentUser();
        Expense expense = expenseRepository.findById(id).orElseThrow();
        
        if (!expense.getUser().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).build();
        }

        expense.setTitle(expenseDetails.getTitle());
        expense.setAmount(expenseDetails.getAmount());
        expense.setCategory(expenseDetails.getCategory());
        expense.setDate(expenseDetails.getDate());
        return ResponseEntity.ok(expenseRepository.save(expense));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Integer id) {
        User currentUser = getCurrentUser();
        Expense expense = expenseRepository.findById(id).orElseThrow();

        if (!expense.getUser().getId().equals(currentUser.getId())) {
            return ResponseEntity.status(403).build();
        }

        expenseRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}