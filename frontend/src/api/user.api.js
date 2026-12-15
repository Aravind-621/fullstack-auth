import api from "./axios";

export const getProfileApi = async signal => {
    const response = await api.get(
        "/users/profile",
        { signal }
    );

    return response.data;
};

export const updateProfileApi = async data => {
    const response = await api.patch(
        "/users/profile",
        data
    );

    return response.data;
};

export const getDashboardApi = async () => {
    const response = await api.get("/users/dashboard");
    return response.data;
};

export const getUsersApi = async (
    page = 1,
    limit = 10,
    signal
) => {
    const response = await api.get("/users", {
        params: { page, limit },
        signal
    });

    return response.data;
};

export const getUserByIdApi = async id => {
    const response = await api.get(`/users/${id}`);
    return response.data;
};