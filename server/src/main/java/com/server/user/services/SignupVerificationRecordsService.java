package com.server.user.services;

import com.server.user.entities.SignupVerificationRecords;
import com.server.user.repositories.SignupVerificationRecordsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class SignupVerificationRecordsService {

  private final SignupVerificationRecordsRepository signupVerificationRecordsRepository;

  public List<SignupVerificationRecords> getAll() {
    return signupVerificationRecordsRepository.findAll();
  }

  public Optional<SignupVerificationRecords> getByEmail(String email) {
    return signupVerificationRecordsRepository.findByUserEmail(email);
  }

  public Optional<SignupVerificationRecords> getByToken(String token) {
    return signupVerificationRecordsRepository.findByToken(token);
  }

  public void save(SignupVerificationRecords resetPasswordRecords) {
    signupVerificationRecordsRepository.save(resetPasswordRecords);
  }

  public void deleteByToken(String token) {
    signupVerificationRecordsRepository.deleteByToken(token);
  }
}
