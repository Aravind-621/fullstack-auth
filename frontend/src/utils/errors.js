export const getApiError = error => {
    if (
        error.code === "ECONNABORTED" ||
        error.code === "ETIMEDOUT"
    ) {
        return "Request timed out. Please try again.";
    }

    if (error.response) {
        return (
            error.response.data?.message ||
            "Request failed. Please try again."
        );
    }

    if (error.request) {
        return "Unable to connect to the server.";
    }

    return error.message || "Something went wrong.";
};

export const getFieldErrors = error => {
    const errors = error.response?.data?.errors;

    const fields = Object.create(null);

    if (!Array.isArray(errors)) {
        return fields;
    }

    for (const item of errors) {
        if (
            typeof item.field === "string" &&
            typeof item.message === "string" &&
            !Object.hasOwn(fields, item.field)
        ) {
            fields[item.field] = item.message;
        }
    }

    return fields;
};