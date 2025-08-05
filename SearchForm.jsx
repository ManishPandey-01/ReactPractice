import { useState, useEffect } from "react";

export default function SearchForm() {
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [message, setMessage] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");
  const [emailAvailable, setEmailAvailable] = useState(null);
  const [debounceTimer, setDebounceTimer] = useState(null);

  const takenEmails = ["test@gmail.com", "admin@gmail.com"];

  
  useEffect(() => {
    if (debounceTimer) clearTimeout(debounceTimer);

    const timer = setTimeout(() => {
      validateEmail(email);
    }, 500);

    setDebounceTimer(timer);
    return () => clearTimeout(timer);
  }, [email]);

  const validateEmail = (emailInput) => {
    const isValidFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput);
    if (!isValidFormat) {
      setEmailError("This is not a valid email format");
      setEmailAvailable(false);
      return;
    }

    if (!emailInput.endsWith("@gmail.com")) {
      setEmailError("Email must end with @gmail.com");
      setEmailAvailable(false);
      return;
    }

    const emailLower = emailInput.toLowerCase();
    if (takenEmails.includes(emailLower)) {
      setEmailError("This email is already taken");
      setEmailAvailable(false);
    } else {
      setEmailError("");
      setEmailAvailable(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (emailError || !emailAvailable) {
      alert("Please fix the email before submitting.");
      return;
    }

    if (message.length > 200) {
      setMessageError("Message must not exceed 200 characters");
      return;
    }

    if (dob < "1970-01-01") {
      alert("Date of Birth cannot be before 1970.");
      return;
    }

    console.log("Username:", username);
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Date of Birth:", dob);
    console.log("Message:", message);
  };

  return (
    <div>
      <h2>Search Form</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username (max 14 characters):</label><br />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value.slice(0, 14))}
            placeholder="Enter username"
          />
          <div>{14 - username.length} characters left</div>
        </div>

        <div>
          <label>Name:</label><br />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
          />
        </div>

        <div>
          <label>Email:</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
          />
          {emailError && <div style={{ color: "red" }}>{emailError}</div>}
        </div>

        <div>
          <label>Date of Birth:</label><br />
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            min="1970-01-01"
          />
        </div>

        <div>
          <label>Message (max 200 characters):</label><br />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter message"
            rows="4"
            cols="50"
          />
          <div>{message.length}/200 characters</div>
          {messageError && (
            <div style={{ color: "red" }}>{messageError}</div>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
