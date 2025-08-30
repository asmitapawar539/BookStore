function loginUser(event) {
    event.preventDefault();
    alert("Login successful!");
    return false;
}

function registerUser(event) {
    event.preventDefault();
    alert("Registered successfully!");
    return false;
}

function filterBooks(subject) {
    const books = {
        "PHP": ["Learn PHP Fast", "PHP & MySQL Web Dev"],
        "Data Science": ["Python for Data Science", "Hands-On ML"],
        "Data Structure": ["DS with C", "Algorithms Unlocked"],
        "Web Technology": ["HTML & CSS", "JavaScript Guide"],
        "My SQL": ["MySQL Crash Course", "SQL for Beginners"],
        "C++":["C++ Primer", "Effective C++"]
    };

    const list = books[subject] || [];
    const container = document.getElementById('book-list');
    container.innerHTML = `<h3>${subject} Books:</h3><ul>` +
        list.map(book => `<li>${book}</li>`).join("") +
        "</ul>";
}
