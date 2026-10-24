package com.server.medicine_restock_cart.exceptions;

public class MedicineRestockCartEmptyException extends RuntimeException {

  private static final String DEFAULT_MESSAGE = "Cart is empty.";

  public MedicineRestockCartEmptyException() {
    this(DEFAULT_MESSAGE);
  }

  public MedicineRestockCartEmptyException(String message) {
    super(message);
  }
}
