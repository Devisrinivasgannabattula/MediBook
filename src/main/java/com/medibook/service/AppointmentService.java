package com.medibook.service;
import com.medibook.entity.*; import com.medibook.repository.*; import org.springframework.stereotype.Service; import org.springframework.transaction.annotation.Transactional;
import java.time.*; import java.util.*;
@Service public class AppointmentService {
 private final AppointmentRepository appointments; private final DoctorRepository doctors;
 public AppointmentService(AppointmentRepository a,DoctorRepository d){appointments=a;doctors=d;}
 public List<Appointment> all(){return appointments.findAllByOrderByAppointmentDateDescAppointmentTimeDesc();}
 @Transactional public Appointment book(Appointment a){
  if(a.getAppointmentDate().isBefore(LocalDate.now())) throw new IllegalArgumentException("Please choose today or a future date.");
  if(a.getAppointmentDate().equals(LocalDate.now()) && !a.getAppointmentTime().isAfter(LocalTime.now())) throw new IllegalArgumentException("Please choose a future time.");
  Doctor doctor=doctors.findById(a.getDoctor().getId()).orElseThrow(()->new NoSuchElementException("Doctor not found"));
  if(!Boolean.TRUE.equals(doctor.getActive())) throw new IllegalArgumentException("This doctor is currently unavailable.");
  if(appointments.existsByDoctorIdAndAppointmentDateAndAppointmentTimeAndStatusNot(doctor.getId(),a.getAppointmentDate(),a.getAppointmentTime(),Appointment.Status.CANCELLED)) throw new IllegalArgumentException("This time slot is already booked. Please choose another.");
  a.setDoctor(doctor); a.setStatus(Appointment.Status.PENDING); a.setReferenceCode("CCK-" + java.util.UUID.randomUUID().toString().replace("-", "").substring(0,16).toUpperCase()); return appointments.save(a);
 }
 @Transactional public Appointment updateStatus(Long id, Appointment.Status status){Appointment a=appointments.findById(id).orElseThrow(()->new NoSuchElementException("Appointment not found")); a.setStatus(status); return appointments.save(a);}
 public Appointment findByReference(String code){return appointments.findByReferenceCodeIgnoreCase(code).orElseThrow(()->new NoSuchElementException("No appointment found for that reference. Check the code and try again."));}
 public Map<String,Object> stats(){Map<String,Object> m=new LinkedHashMap<>();m.put("total",appointments.count());m.put("pending",appointments.countByStatus(Appointment.Status.PENDING));m.put("confirmed",appointments.countByStatus(Appointment.Status.CONFIRMED));m.put("completed",appointments.countByStatus(Appointment.Status.COMPLETED));return m;}
}
