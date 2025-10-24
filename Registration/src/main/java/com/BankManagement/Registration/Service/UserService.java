package com.BankManagement.Registration.Service;

import com.BankManagement.Registration.Model.User;
import java.util.List;

public interface UserService {
    User authenticate(String email, String password);
    List<User> getAllUsers();
}
