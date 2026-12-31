export function isValidYear (year) {
   const validYear = year >= 1900 && year <= new Date().getFullYear()
    return validYear
};