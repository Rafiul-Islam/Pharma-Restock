package com.server.medicine.exceptions;

public class DuplicateMedicineCompanyException extends RuntimeException {
  public DuplicateMedicineCompanyException(String message) {
    super(message);
  }

  public DuplicateMedicineCompanyException() {
    super("Company already exist");
  }
}
