package com.example.react;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/faculty")
@CrossOrigin(origins = "http://localhost:3000")
public class FacultyController {
    @Autowired
    FacultyRepo repo;

    @PostMapping("/add")
    public String addFaculty(@RequestBody Faculty faculty) {
        repo.save(faculty);
        return "Faculty Added Successfully";
    }

    @GetMapping("/all")
    public List<Faculty> getAllFaculty() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public Faculty getFacultyById(@PathVariable String id) {
        Optional<Faculty> faculty = repo.findById(id);
        return faculty.orElse(null);
    }

    @PutMapping("/update/{id}")
    public String updateFaculty(@PathVariable String id,
                                @RequestBody Faculty updatedFaculty) {

        Optional<Faculty> optionalFaculty = repo.findById(id);

        if (optionalFaculty.isPresent()) {
            Faculty f = optionalFaculty.get();

            f.setName(updatedFaculty.getName());
            f.setDepartment(updatedFaculty.getDepartment());
            f.setDesignation(updatedFaculty.getDesignation());
            f.setExperience(updatedFaculty.getExperience());
            f.setSpecialization(updatedFaculty.getSpecialization());
            f.setEmail(updatedFaculty.getEmail());
            f.setPhone(updatedFaculty.getPhone());

            repo.save(f);
            return "Faculty Updated Successfully";
        } else {
            return "Faculty Not Found";
        }
    }

    // ➤ DELETE FACULTY
    @DeleteMapping("/delete/{id}")
    public String deleteFaculty(@PathVariable String id) {

        if (repo.existsById(id)) {
            repo.deleteById(id);
            return "Faculty Deleted Successfully";
        } else {
            return "Faculty Not Found";


        }
    }
}