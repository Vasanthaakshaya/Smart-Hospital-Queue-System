package com.example.demo.service;

import com.example.demo.model.Doctor;
import com.example.demo.model.Patient;
import com.example.demo.repository.DoctorRepository;
import com.example.demo.repository.PatientRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PatientService {

    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public PatientService(PatientRepository patientRepository, DoctorRepository doctorRepository) {
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    public Patient registerPatient(Patient patient) {
        Doctor assignedDoctor = findDoctorBySymptoms(patient.getSymptoms());

        patient.setAssignedDoctor(assignedDoctor);
        patient.setTokenNumber("TKN" + System.currentTimeMillis());
        patient.setQueueStatus("WAITING");

        return patientRepository.save(patient);
    }

    private Doctor findDoctorBySymptoms(String symptoms) {
        String text = symptoms.toLowerCase();
        List<Doctor> doctors = doctorRepository.findAll();

        String specialization = "General Physician";

        if (text.contains("heart") || text.contains("chest")) {
            specialization = "Cardiologist";
        } else if (text.contains("skin") || text.contains("rash") || text.contains("acne")) {
            specialization = "Dermatologist";
        } else if (text.contains("brain") || text.contains("headache")) {
            specialization = "Neurologist";
        } else if (text.contains("bone") || text.contains("joint")) {
            specialization = "Orthopedic";
        } else if (text.contains("baby") || text.contains("child")) {
            specialization = "Pediatrician";
        } else if (text.contains("ear") || text.contains("nose") || text.contains("throat")) {
            specialization = "ENT Specialist";
        }

        String finalSpecialization = specialization;

        return doctors.stream()
                .filter(d -> d.getSpecialization().equalsIgnoreCase(finalSpecialization))
                .findFirst()
                .orElse(doctors.get(0));
    }
}
