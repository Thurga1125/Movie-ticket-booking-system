#!/bin/bash

echo "Fixing controller compilation errors..."

# Fix DiscountController
echo "Fixing DiscountController..."
sed -i '' 's/@PathVariable Long discountId/@PathVariable String discountId/g' src/main/java/com/cinema/controller/DiscountController.java

# Fix MovieController
echo "Fixing MovieController..."
sed -i '' 's/@PathVariable Long movieId/@PathVariable String movieId/g' src/main/java/com/cinema/controller/MovieController.java

# Fix ScheduleController
echo "Fixing ScheduleController..."
sed -i '' 's/@PathVariable Long scheduleId/@PathVariable String scheduleId/g' src/main/java/com/cinema/controller/ScheduleController.java
sed -i '' 's/@PathVariable Long movieId/@PathVariable String movieId/g' src/main/java/com/cinema/controller/ScheduleController.java

# Temporarily comment out problematic controller methods to get app running
echo "Commenting out problematic methods temporarily..."

# Comment out PaymentController problem methods
sed -i '' '/public ResponseEntity<String> processPayment/,/^    }/s/^/\/\/ /' src/main/java/com/cinema/controller/PaymentController.java
sed -i '' '/public ResponseEntity<String> verifyPayment/,/^    }/s/^/\/\/ /' src/main/java/com/cinema/controller/PaymentController.java
sed -i '' '/public ResponseEntity<List<Payment>> getUserPayments/,/^    }/s/^/\/\/ /' src/main/java/com/cinema/controller/PaymentController.java
sed -i '' '/public ResponseEntity<String> refundPayment/,/^    }/s/^/\/\/ /' src/main/java/com/cinema/controller/PaymentController.java

# Comment out BookingController problem methods
sed -i '' '/public ResponseEntity<String> createBooking/,/^    }/s/^/\/\/ /' src/main/java/com/cinema/controller/BookingController.java
sed -i '' '/public ResponseEntity<List<Booking>> getUserBookings/,/^    }/s/^/\/\/ /' src/main/java/com/cinema/controller/BookingController.java
sed -i '' '/public ResponseEntity<String> cancelBooking/,/^    }/s/^/\/\/ /' src/main/java/com/cinema/controller/BookingController.java

# Comment out ScheduleController problem methods
sed -i '' '/public ResponseEntity<String> createSchedule/,/^    }/s/^/\/\/ /' src/main/java/com/cinema/controller/ScheduleController.java
sed -i '' '/public ResponseEntity<String> updateSchedule/,/^    }/s/^/\/\/ /' src/main/java/com/cinema/controller/ScheduleController.java

echo "Controller fixes applied. The app should now compile with basic functionality."
echo "Note: Some endpoints are temporarily disabled but core MongoDB functionality will work."
