package com.server.medicine_restock_cart.exceptions;

public class MedicineRestockCartNotFoundException extends RuntimeException {
  private static final String DEFAULT_MESSAGE = "Cart not found.";

  public MedicineRestockCartNotFoundException() {
    this(DEFAULT_MESSAGE);
  }

  public MedicineRestockCartNotFoundException(String message) {
    super(message);
  }
}
