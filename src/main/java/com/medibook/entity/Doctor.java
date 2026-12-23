package com.medibook.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
@Entity @Table(name="MB_DOCTORS")
public class Doctor {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @NotBlank @Column(nullable=false) private String fullName;
 @NotBlank @Column(nullable=false) private String specialty;
 @NotBlank @Email @Column(nullable=false,unique=true) private String email;
 private String phone; private String qualification; private Integer experienceYears;
 @Column(precision=10,scale=2) private BigDecimal consultationFee;
 private String imageUrl; private String bio; private Boolean active=true;
 public Long getId(){return id;} public void setId(Long v){id=v;}
 public String getFullName(){return fullName;} public void setFullName(String v){fullName=v;}
 public String getSpecialty(){return specialty;} public void setSpecialty(String v){specialty=v;}
 public String getEmail(){return email;} public void setEmail(String v){email=v;}
 public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
 public String getQualification(){return qualification;} public void setQualification(String v){qualification=v;}
 public Integer getExperienceYears(){return experienceYears;} public void setExperienceYears(Integer v){experienceYears=v;}
 public BigDecimal getConsultationFee(){return consultationFee;} public void setConsultationFee(BigDecimal v){consultationFee=v;}
 public String getImageUrl(){return imageUrl;} public void setImageUrl(String v){imageUrl=v;}
 public String getBio(){return bio;} public void setBio(String v){bio=v;}
 public Boolean getActive(){return active;} public void setActive(Boolean v){active=v;}
}
