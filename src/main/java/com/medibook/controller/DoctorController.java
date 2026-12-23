package com.medibook.controller;
import com.medibook.entity.Doctor; import com.medibook.repository.DoctorRepository; import jakarta.validation.Valid; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/doctors") public class DoctorController {
 private final DoctorRepository repo; public DoctorController(DoctorRepository r){repo=r;}
 @GetMapping public List<Doctor> all(@RequestParam(required=false) String specialty){return specialty==null||specialty.isBlank()?repo.findByActiveTrue():repo.findBySpecialtyContainingIgnoreCaseAndActiveTrue(specialty);}
 @GetMapping("/{id}") public Doctor one(@PathVariable Long id){return repo.findById(id).orElseThrow(()->new NoSuchElementException("Doctor not found"));}
 @PostMapping public Doctor create(@Valid @RequestBody Doctor d){d.setId(null);return repo.save(d);}
 @PutMapping("/{id}") public Doctor update(@PathVariable Long id,@Valid @RequestBody Doctor d){Doctor old=one(id);d.setId(old.getId());return repo.save(d);}
 @DeleteMapping("/{id}") public void deactivate(@PathVariable Long id){Doctor d=one(id);d.setActive(false);repo.save(d);}
}
