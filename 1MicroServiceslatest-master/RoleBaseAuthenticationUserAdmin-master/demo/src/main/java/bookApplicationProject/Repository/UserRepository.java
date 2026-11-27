package bookApplicationProject.Repository;

import bookApplicationProject.Entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository
        extends JpaRepository<User, Integer> {

    User findByUsername(String username);

    User findByEmail(String email);

    User findByUsernameAndEmail(
            String username,
            String email
    );
}