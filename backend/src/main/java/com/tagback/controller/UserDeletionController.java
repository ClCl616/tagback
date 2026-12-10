package com.tagback.controller;
import com.tagback.config.*;
import com.tagback.service.UserDeletionService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin/users")
public class UserDeletionController {
    private final UserDeletionService service;
    private final AuthOriginGuard origins;
    public UserDeletionController(UserDeletionService service,AuthOriginGuard origins){this.service=service;this.origins=origins;}
    @DeleteMapping("/{id}") @AdminOnly
    public ResponseEntity<Void> delete(@PathVariable long id,@RequestAttribute(AdminPrincipal.ATTRIBUTE) AdminPrincipal admin,HttpServletRequest request){
        origins.check(request);service.delete(id,admin);return ResponseEntity.noContent().build();
    }
}
