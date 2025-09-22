 function runTracker() {
      const output = document.getElementById("output");
      output.innerHTML = "";
    

    // Book data
    const books = [
      { title: "The Great Gatsby", author: "F. Scott Fitzgerald", dueDate: "2025-09-30", returned: false },
      { title: "1984", author: "George Orwell", dueDate: "2025-09-18", returned: true },
      { title: "Dune", author: "Frank Herbert", dueDate: "2025-09-25", returned: false },
      { title: "Clean Code", author: "Robert C. Martin", dueDate: "2025-09-10", returned: false }
    ];

    const categories = ["Fiction", "Non-fiction", "Sci-Fi", "Programming"];
    const maxBooksAllowed = 3;
    let borrowedCount = 0;

    output.innerHTML += "1️⃣ Books Borrowed by User\n";
    for (let i = 0; i < books.length; i++) {
      if (books[i].returned) {
        // Skip books that are already returned
        continue;
      }
      output.innerHTML += `- ${books[i].title}\n`;
      borrowedCount++;
      if (borrowedCount >= maxBooksAllowed) {
        output.innerHTML += "⚠️ Maximum borrowing limit reached!\n\n";
        break; // Stop when max books reached
      }
    }
    output.innerHTML += "\n";

    output.innerHTML += "2️⃣  Counting Overdue Days\n";
    let today = new Date("2025-09-22"); // pretend today's date
    let dueDate = new Date("2025-09-10");
    let overdueDays = 0;

    while (dueDate < today) {
      overdueDays++;
      dueDate.setDate(dueDate.getDate() + 1);
    }
    output.innerHTML += `Overdue days: ${overdueDays}\n\n`;

    output.innerHTML += "3️⃣  Fine Message\n";
    let fine = overdueDays * 2; // ₹2 per overdue day
    let messageCount = 0;
    do {
      output.innerHTML += `Fine Message: Your fine is ₹${fine}\n`;
      messageCount++;
    } while (fine > 0 && messageCount < 1); 
    output.innerHTML += "\n";

    output.innerHTML += "4️⃣ Book Details\n";
    const bookObj = { title: "Dune", author: "Frank Herbert", dueDate: "2025-09-25" };
    for (let key in bookObj) {
      output.innerHTML += `${key}: ${bookObj[key]}\n`;
    }
    output.innerHTML += "\n";

    output.innerHTML += "5️⃣  Book Categories\n";
    for (let category of categories) {
      output.innerHTML += `Category: ${category}\n`;
    }
}