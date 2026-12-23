package com.medibook.controller;
import com.medibook.entity.Appointment; import com.medibook.service.AppointmentService; import jakarta.validation.Valid; import org.springframework.web.bind.annotation.*; import java.util.*;
@RestController @RequestMapping("/api/appointments") public class AppointmentController {
 private final AppointmentService service; public AppointmentController(AppointmentService s){service=s;}
 @GetMapping("/track/{referenceCode}") public Map<String,Object> track(@PathVariable String referenceCode){Appointment a=service.findByReference(referenceCode);Map<String,Object> result=new LinkedHashMap<>();result.put("referenceCode",a.getReferenceCode());result.put("patientName",a.getPatientName());result.put("doctorName",a.getDoctor().getFullName());result.put("doctorSpecialty",a.getDoctor().getSpecialty());result.put("doctorPhone",a.getDoctor().getPhone());result.put("doctorEmail",a.getDoctor().getEmail());result.put("appointmentDate",a.getAppointmentDate());result.put("appointmentTime",a.getAppointmentTime());result.put("status",a.getStatus());result.put("reason","For privacy, appointment notes are not displayed here.");return result;}
 @PostMapping public Appointment book(@Valid @RequestBody Appointment a){return service.book(a);}
 @GetMapping("/stats") public Map<String,Object> stats(){return service.stats();}
}
