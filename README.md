# Password-Strength-Checker
A modern React-based Password Strength Checker that analyzes password security using entropy calculation, pattern detection, and intelligent recommendations, with built-in password generation features.


#  Password Strength Checker

A modern, interactive Password Strength Checker built with React that evaluates password security using entropy analysis, pattern detection, and intelligent recommendations.

---

##  Features

*  **Real-time Password Analysis**

  * Instantly evaluates password strength as you type

*  **Entropy-Based Strength Calculation**

  * Uses mathematical entropy to measure password randomness

*  **Pattern Detection**

  * Detects:

    * Common passwords
    * Sequential patterns
    * Dictionary words

*  **Smart Recommendations**

  * Suggests improvements to strengthen weak passwords

*  **Strength Meter UI**

  * Visual indicator with score, color, and label

*  **Password Generator**

  * Generate strong random passwords
  * Create secure passphrases
  * Improve existing passwords

*  **Crack Time Estimation**

  * Estimates how long it would take to crack the password

---

##  Tech Stack

* **Frontend:** React + Vite
* **Styling:** CSS Modules
* **Logic:**

  * Entropy Calculation
  * Pattern Detection Algorithms
  * Rule-based Validation Engine

---

##  Project Structure

```
src/
│
├── components/
│   ├── PasswordInput.jsx
│   ├── StrengthMeter.jsx
│   ├── Suggestions.jsx
│   └── GeneratedPasswords.jsx
│
├── hooks/
│   └── usePasswordStrength.js
│
├── utils/
│   ├── entropyCalculator.js
│   ├── passwordRules.js
│   ├── patternDetector.js
│   ├── recommendationEngine.js
│   └── generator.js
│
├── App.jsx
└── main.jsx
```

---

##  Installation & Setup

1. Clone the repository:

```bash
git clone https://github.com/hemanth1653/Password-Strength-Checker.git
```

2. Navigate into the project:

```bash
cd password-strength-checker
```

3. Install dependencies:

```bash
npm install
```

4. Run the development server:

```bash
npm run dev
```

5. Open in browser:

```
http://localhost:5173
```

---

##  How It Works

### 1. Entropy Calculation

* Calculates password strength based on:

  * Character set size
  * Password length

### 2. Rule Validation

* Checks:

  * Length
  * Uppercase letters
  * Lowercase letters
  * Numbers
  * Symbols

### 3. Pattern Detection

* Identifies:

  * Common passwords
  * Repeated patterns
  * Sequential characters

### 4. Recommendation Engine

* Suggests improvements based on:

  * Failed rules
  * Detected vulnerabilities

---

##  UI Highlights

* Clean modern interface
* Dynamic strength bar with glow effects
* Tab-based password generator
* Real-time feedback system

---

##  Future Improvements

*  Integration with HaveIBeenPwned API
*  Multi-language support
*  Mobile optimization
*  AI-based password suggestions
*  Learning-based security scoring

---

##  Contributing

Contributions are welcome!

1. Fork the repo
2. Create a new branch
3. Make your changes
4. Submit a pull request

---

##  License

This project is licensed under the MIT License.

---

##  Author

Developed by **Hemanth Bandaru**

---

##  Support

If you like this project, give it a ⭐ on GitHub!
