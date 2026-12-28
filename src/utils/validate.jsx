const validateEmail = (email) => {
    const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)
    return isEmailValid
}

const NAME_MAX = 50 // First and last name, each. Same limit as the backend.

// Same rule as the backend: 8-20 characters with a lowercase letter, an uppercase letter, a digit and a symbol. Other characters are allowed too.
const PASSWORD_SYMBOL = /[-#!$@£%^&*()_+|~=`{}[\]:";'<>?,./\\ ]/

const validatePass = (pass) => {
    return pass.length >= 8 && pass.length <= 20 && [/[a-z]/, /[A-Z]/, /[0-9]/, PASSWORD_SYMBOL].every((rule) => rule.test(pass))
}

const validateLogin = (email, password) => {
    if (!email.trim()) return "Email required!"
    if (!validateEmail(email.trim())) return "Invalid Email!"
    if (!password.trim()) return "Password required!"
    return null
}

const validateSignup = (firstName, lastName, email, password) => {
    if (!firstName.trim()) return "Firstname required!"
    if (!lastName.trim()) return "Lastname required!"
    if (!email.trim()) return "Email required!"
    if (!validateEmail(email.trim())) return "Invalid Email!"
    if (!password.trim()) return "Password required!"
    if (!validatePass(password)) {
        return "Your password must be 8-20 characters and include at least one uppercase letter, one lowercase letter, one number, and one special character."
    }
    return null
}

export { NAME_MAX, validateEmail, validatePass, validateSignup, validateLogin }