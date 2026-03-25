package com.trackwise.trackwise.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.trackwise.trackwise.entity.Expense;
import com.trackwise.trackwise.entity.User;
import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, Integer> {
    List<Expense> findByUser(User user);
}