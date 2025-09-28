package com.cherylorcutt.juniemvc.exceptions;

public class ShipmentNotFoundException extends RuntimeException {
    public ShipmentNotFoundException(String message) {
        super(message);
    }
    public ShipmentNotFoundException(Integer id) {
        super("Shipment not found with ID: " + id);
    }
}
