// 1. Movie List Storage
const availableMovies = ["Dune: Part Two", "The Marvels", "Oppenheimer", "Wonka", "Mission: Impossible"];

// 2. User Input (for demo purposes, hardcoded — replace with prompt or form input in real use)
const userSelectedMovie = "Oppenheimer"; // You can change this to test other inputs

// 3. Check Availability
if (availableMovies.includes(userSelectedMovie)) {
  // 4. Booking Confirmation
  console.log("Ticket booked");
} else {
  console.log("Movie not available");
}
