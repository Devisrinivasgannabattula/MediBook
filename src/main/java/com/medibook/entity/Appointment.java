package com.medibook.entity;
import jakarta.persistence.*; import jakarta.validation.constraints.*; import java.time.*;
@Entity @Table(name="MB_APPOINTMENTS", indexes=@Index(name="IDX_MB_APPT_DATE",columnList="appointmentDate,appointmentTime"))
public class Appointment {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank @Column(nullable=false) private String patientName;
 @Column(unique=true,length=24,updatable=false) private String referenceCode;
 @NotBlank @Email @Column(nullable=false) private String patientEmail;
 @NotBlank private String patientPhone;
 @ManyToOne(optional=false,fetch=FetchType.EAGER) @JoinColumn(name="doctor_id") private Doctor doctor;
 @NotNull @Column(nullable=false) private LocalDate appointmentDate;
 @NotNull @Column(nullable=false) private LocalTime appointmentTime;
 @Column(length=1000) private String reason;
 @Enumerated(EnumType.STRING) @Column(nullable=false) private Status status=Status.PENDING;
 @Column(nullable=false,updatable=false) private LocalDateTime createdAt=LocalDateTime.now();
 public enum Status { PENDING, CONFIRMED, COMPLETED, CANCELLED }
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public String getReferenceCode(){return referenceCode;} public void setReferenceCode(String v){referenceCode=v;}
 public String getPatientName(){return patientName;} public void setPatientName(String v){patientName=v;}
 public String getPatientEmail(){return patientEmail;} public void setPatientEmail(String v){patientEmail=v;}
 public String getPatientPhone(){return patientPhone;} public void setPatientPhone(String v){patientPhone=v;}
 public Doctor getDoctor(){return doctor;} public void setDoctor(Doctor v){doctor=v;}
 public LocalDate getAppointmentDate(){return appointmentDate;} public void setAppointmentDate(LocalDate v){appointmentDate=v;}
 public LocalTime getAppointmentTime(){return appointmentTime;} public void setAppointmentTime(LocalTime v){appointmentTime=v;}
 public String getReason(){return reason;} public void setReason(String v){reason=v;}
 public Status getStatus(){return status;} public void setStatus(Status v){status=v;}
 public LocalDateTime getCreatedAt(){return createdAt;} public void setCreatedAt(LocalDateTime v){createdAt=v;}
}
