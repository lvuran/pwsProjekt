package tvz.hr.pws.projekt.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import tvz.hr.pws.projekt.model.AppUser;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<AppUser, Long> {
    Optional<AppUser> findByUsername(String username);
    List<AppUser> findByNameContainingIgnoreCaseAndSurnameContainingIgnoreCase(String name, String surname);
    List<AppUser> findByNameContainingIgnoreCaseOrSurnameContainingIgnoreCase(String name, String surname);
    Optional<AppUser> findByEmail(String email);
}
