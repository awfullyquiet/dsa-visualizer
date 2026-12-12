// REGEX PATTERNS

const patterns = {
    integer: /^(0|-?[1-9][0-9]*)$/,
    positiveInteger: /^[1-9][0-9]*$/,
    nonNegativeInteger: /^(0|[1-9][0-9]*)$/
};


// INTEGER VALIDATION

function validateInteger(value) {
    const text = value.trim();

    if (!patterns.integer.test(text)) {
        return "Enter a valid whole number.";
    }

    if (!Number.isSafeInteger(Number(text))) {
        return "Number is outside the supported range.";
    }

    return "";
}


// COMMA-SEPARATED VALUES VALIDATION

function validateValues(value) {
    const values = value.trim().split(",");

    for (let i = 0; i < values.length; i++) {
        const error = validateInteger(values[i]);

        if (error) {
            return `Invalid value at position ${i + 1}.`;
        }
    }

    return "";
}


// SIZE VALIDATION

function validateSize(value) {
    const error = validateInteger(value);

    if (error) return error;

    const size = Number(value);

    if (size < 1 || size > 10) {
        return "Size must be between 1 and 10.";
    }

    return "";
}


// INDEX FORMAT VALIDATION

function validateIndexFormat(value) {
    const error = validateInteger(value);

    if (error) return error;

    if (Number(value) < 0) {
        return "Index cannot be negative.";
    }

    return "";
}


// DISPLAY ERROR

function setInputError(element, message) {
    element.classList.add("input-error");

    element.setAttribute("aria-invalid", "true");

    element.setCustomValidity(message);

    const errorMsg =
        document.getElementById(`${element.id}-error`) ||
        (element.id === "input-values"
            ? document.getElementById("errorMsg")
            : null);

    if (errorMsg) {
        errorMsg.textContent = message;
    }
}


// CLEAR ERROR

function clearInputError(element) {
    element.classList.remove("input-error");

    element.removeAttribute("aria-invalid");

    element.setCustomValidity("");

    const errorMsg =
        document.getElementById(`${element.id}-error`) ||
        (element.id === "input-values"
            ? document.getElementById("errorMsg")
            : null);

    if (errorMsg) {
        errorMsg.textContent = "";
    }
}


// ATTACH VALIDATION EVENTS

function bindValidation(id, validator) {
    const element = document.getElementById(id);

    if (!element) return;

    element.addEventListener("input", () => {
        clearInputError(element);
    });

    element.addEventListener("blur", () => {

        if (element.validity.badInput) {
            setInputError(element, "Enter a valid number.");
            return;
        }

        if (element.value.trim() === "") return;

        const error = validator(element.value);

        if (error) {
            setInputError(element, error);
        } else {
            clearInputError(element);
        }
    });
}


// INITIALIZE VALIDATION

bindValidation("input-values", validateValues);

bindValidation("data-size", validateSize);

bindValidation("index-input", validateIndexFormat);

bindValidation("value-input", validateInteger);