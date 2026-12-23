package com.medibook.repository;
import com.medibook.entity.Doctor; import org.springframework.data.jpa.repository.JpaRepository; import java.util.List;
public interface DoctorRepository extends JpaRepository<Doctor,Long> { List<Doctor> findByActiveTrue(); List<Doctor> findBySpecialtyContainingIgnoreCaseAndActiveTrue(String specialty); }
