//patterns for regex
const patterns = {
    integer: /^(0|-?[1-9][0-9]*)$/,
    positiveInteger: /^[1-9][0-9]*$/,
    nonNegativeInteger: /^(0|[1-9][0-9]*)$/
};
//constants for size limit
const VALIDATION_LIMITS = {
    minSize: 1,
    maxSize: 10
};

// function so user doesnt leave emoty field
function validateRequired(value) {
    if (String(value ?? "").trim() === "") {
        return "This field is required.";
    }

    return "";
}

// whole num test
function validateInteger(value) {
    const requiredError = validateRequired(value);

    if (requiredError) return requiredError;

    const text = String(value).trim();

    if (!patterns.integer.test(text)) {
        return "Enter a valid whole number.";
    }

    if (!Number.isSafeInteger(Number(text))) {
        return "Number is outside the supported range.";
    }

    return "";
}


function validatePositiveInteger(value) {
    const error = validateInteger(value);

    if (error) return error;

    if (Number(value) <= 0) {
        return "Enter a positive integer.";
    }

    return "";
}


function validateNonNegativeInteger(value) {
    const error = validateInteger(value);

    if (error) return error;

    if (Number(value) < 0) {
        return "Number cannot be negative.";
    }

    return "";
}


// array value valitation
function validateValues(value) {
    const requiredError = validateRequired(value);

    if (requiredError) return requiredError;

    const values = String(value).trim().split(",");

    for (let i = 0; i < values.length; i++) {
        const error = validateInteger(values[i]);

        if (error) {
            return `Invalid value at position ${i + 1}: ${error}`;
        }
    }

    return "";
}


// array size validation
function validateSize(
    value,
    min = VALIDATION_LIMITS.minSize,
    max = VALIDATION_LIMITS.maxSize
) {
    const error = validateInteger(value);

    if (error) return error;

    const size = Number(value);

    if (size < min || size > max) {
        return `Size must be between ${min} and ${max}.`;
    }

    return "";
}


function validateIndexFormat(value) {
    const error = validateInteger(value);

    if (error) return error;

    if (Number(value) < 0) {
        return "Index cannot be negative.";
    }

    return "";
}


// see if values can fit to given capacity
function validateCapacity(capacity, elementCount) {
    if (!Number.isSafeInteger(capacity) || capacity < 1) {
        return "Invalid capacity.";
    }

    if (!Number.isSafeInteger(elementCount) || elementCount < 0) {
        return "Invalid element count.";
    }

    if (elementCount > capacity) {
        return `Capacity is ${capacity}, but ${elementCount} elements were supplied.`;
    }

    return "";
}


function validateInsertionIndex(index, activeSize) {
    if (!Number.isSafeInteger(activeSize) || activeSize < 0) {
        return "Invalid active size.";
    }

    if (!Number.isSafeInteger(index)) {
        return "Index must be a valid integer.";
    }

    if (index < 0 || index > activeSize) {
        return `Insertion index must be between 0 and ${activeSize}.`;
    }

    return "";
}



function validateDeletionIndex(index, activeSize) {
    if (!Number.isSafeInteger(activeSize) || activeSize < 0) {
        return "Invalid active size.";
    }

    if (activeSize === 0) {
        return "The data structure is empty.";
    }

    if (!Number.isSafeInteger(index)) {
        return "Index must be a valid integer.";
    }

    if (index < 0 || index >= activeSize) {
        return `Deletion index must be between 0 and ${activeSize - 1}.`;
    }

    return "";
}



function validateAccessIndex(index, activeSize) {
    if (!Number.isSafeInteger(activeSize) || activeSize < 0) {
        return "Invalid active size.";
    }

    if (activeSize === 0) {
        return "The data structure is empty.";
    }

    if (!Number.isSafeInteger(index)) {
        return "Index must be a valid integer.";
    }

    if (index < 0 || index >= activeSize) {
        return `Index must be between 0 and ${activeSize - 1}.`;
    }

    return "";
}



function validateUpdateIndex(index, activeSize) {
    return validateAccessIndex(index, activeSize);
}


function validateNotFull(capacity, activeSize) {
    const error = validateCapacity(capacity, activeSize);

    if (error) return error;

    if (activeSize >= capacity) {
        return "The data structure is full.";
    }

    return "";
}


/
function validateNotEmpty(activeSize) {
    if (!Number.isSafeInteger(activeSize) || activeSize < 0) {
        return "Invalid active size.";
    }

    if (activeSize === 0) {
        return "The data structure is empty.";
    }

    return "";
}

function parseValues(value) {
    const error = validateValues(value);

    if (error) {
        return {
            valid: false,
            values: null,
            error: error
        };
    }

    const values = String(value)
        .split(",")
        .map(item => Number(item.trim()));

    return {
        valid: true,
        values: values,
        error: ""
    };
}



function getErrorElement(element) {
    return (
        document.getElementById(`${element.id}-error`) ||

        (
            element.id === "input-values"
                ? document.getElementById("errorMsg")
                : null
        )
    );
}


// set error message 
function setInputError(element, message) {
    if (!element) return;

    element.classList.add("input-error");

    element.setAttribute("aria-invalid", "true");

    element.setCustomValidity(message);

    const errorMsg = getErrorElement(element);

    if (errorMsg) {
        errorMsg.textContent = message;
    }
}

function clearInputError(element) {
    if (!element) return;

    element.classList.remove("input-error");

    element.removeAttribute("aria-invalid");

    element.setCustomValidity("");

    const errorMsg = getErrorElement(element);

    if (errorMsg) {
        errorMsg.textContent = "";
    }
}



function validateField(element, validator) {
    if (!element) return false;

    if (element.validity.badInput) {
        setInputError(element, "Enter a valid number.");

        return false;
    }

    const error = validator(element.value);

    if (error) {
        setInputError(element, error);

        return false;
    }

    clearInputError(element);

    return true;
}


function validateFields(fields) {
    let allValid = true;

    for (const field of fields) {
        const valid = validateField(
            field.element,
            field.validator
        );

        if (!valid) {
            allValid = false;
        }
    }

    return allValid;
}


function bindValidation(id, validator) {
    const element = document.getElementById(id);

    if (!element) return;

    // Clear old errors while editing
    element.addEventListener("input", () => {
        clearInputError(element);
    });

    // Validate when leaving the field
    element.addEventListener("blur", () => {

        if (element.validity.badInput) {
            setInputError(
                element,
                "Enter a valid number."
            );

            return;
        }

        // Avoid showing required-field errors before the user attempts an operation
        if (element.value.trim() === "") {
            clearInputError(element);
            return;
        }

        validateField(element, validator);
    });
}




bindValidation("input-values", validateValues);

bindValidation("data-size", validateSize);

bindValidation("index-input", validateIndexFormat);

bindValidation("value-input", validateInteger);