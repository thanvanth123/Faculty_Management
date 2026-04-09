package com.example.react;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface FacultyRepo extends MongoRepository<Faculty,String> {
}
