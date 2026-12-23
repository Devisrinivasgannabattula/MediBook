package com.medibook.repository;
import com.medibook.entity.Appointment; import org.springframework.data.jpa.repository.JpaRepository; import java.time.LocalDate; import java.time.LocalTime; import java.util.List;
public interface AppointmentRepository extends JpaRepository<Appointment,Long> {
 boolean existsByDoctorIdAndAppointmentDateAndAppointmentTimeAndStatusNot(Long doctorId, LocalDate date, LocalTime time, Appointment.Status status);
 List<Appointment> findAllByOrderByAppointmentDateDescAppointmentTimeDesc();
 long countByStatus(Appointment.Status status);
 java.util.Optional<Appointment> findByReferenceCodeIgnoreCase(String referenceCode);
}
