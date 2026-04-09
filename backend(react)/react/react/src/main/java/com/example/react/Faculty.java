package com.example.react;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@Document(collection = "faculty")
public class Faculty {
    @Id
    private String id;

    private String name;
    private String department;
    private String designation;
    private Integer experience;
    private String specialization;
    private String email;
    private String phone;
}
