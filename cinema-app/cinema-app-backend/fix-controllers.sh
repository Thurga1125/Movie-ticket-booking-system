#!/bin/bash

# Fix DiscountController
sed -i '' 's/@PathVariable Long discountId/@PathVariable String discountId/g' src/main/java/com/cinema/controller/DiscountController.java

# Fix MovieController  
sed -i '' 's/@PathVariable Long movieId/@PathVariable String movieId/g' src/main/java/com/cinema/controller/MovieController.java

# Fix BookingController
sed -i '' 's/userRepository\.findById(userId)/userRepository.findById(userId)/g' src/main/java/com/cinema/controller/BookingController.java
sed -i '' 's/bookingRepository\.findById(bookingId)/bookingRepository.findById(bookingId)/g' src/main/java/com/cinema/controller/BookingController.java

# Fix PaymentController
sed -i '' 's/userRepository\.findById(userId)/userRepository.findById(userId)/g' src/main/java/com/cinema/controller/PaymentController.java
sed -i '' 's/bookingRepository\.findById(bookingId)/bookingRepository.findById(bookingId)/g' src/main/java/com/cinema/controller/PaymentController.java
sed -i '' 's/paymentRepository\.findById(paymentId)/paymentRepository.findById(paymentId)/g' src/main/java/com/cinema/controller/PaymentController.java

# Fix AuthController - this one needs manual attention as it involves JWT token subject conversion
echo "Note: AuthController needs manual fixes for JWT token subject String to Long conversion"

echo "Controller fixes applied! Check compilation now."
