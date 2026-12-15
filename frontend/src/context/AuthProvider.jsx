import {
    useState,
    useEffect,
    useCallback,
    useRef
} from "react";

import AuthContext from "./AuthContext";

import {
    signupApi,
    loginApi,
    logoutApi,
    getMeApi
} from "../api/auth.api";

import { getApiError } from "../utils/errors";

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sessionError, setSessionError] = useState("");
    const [sessionMessage, setSessionMessage] = useState("");

    const sessionController = useRef(null);
    const requestVersion = useRef(0);

    const cancelSessionCheck = useCallback(() => {
        requestVersion.current += 1;

        sessionController.current?.abort();
        sessionController.current = null;
    }, []);

    const clearSession = useCallback((message = "") => {
        cancelSessionCheck();

        setUser(null);
        setLoading(false);
        setSessionError("");
        setSessionMessage(message);
    }, [cancelSessionCheck]);

    const refreshUser = useCallback(async () => {
        cancelSessionCheck();

        const version = requestVersion.current;
        const controller = new AbortController();

        sessionController.current = controller;

        setLoading(true);
        setSessionError("");

        try {
            const response = await getMeApi(
                controller.signal
            );

            if (
                controller.signal.aborted ||
                version !== requestVersion.current
            ) {
                return;
            }

            setUser(response.data);

            return response.data;

        } catch (error) {
            if (
                controller.signal.aborted ||
                version !== requestVersion.current
            ) {
                return;
            }

            if (error.response?.status === 401) {
                setUser(null);
            } else {
                setSessionError(getApiError(error));
            }

        } finally {
            if (
                !controller.signal.aborted &&
                version === requestVersion.current
            ) {
                setLoading(false);
                sessionController.current = null;
            }
        }
    }, [cancelSessionCheck]);

    useEffect(() => {
        refreshUser();

        return cancelSessionCheck;
    }, [refreshUser, cancelSessionCheck]);

    useEffect(() => {
        const handleUnauthorized = () => {
            clearSession(
                "Your session has expired. Please sign in again."
            );
        };

        window.addEventListener(
            "auth:unauthorized",
            handleUnauthorized
        );

        return () => {
            window.removeEventListener(
                "auth:unauthorized",
                handleUnauthorized
            );
        };
    }, [clearSession]);

    const signup = async data => {
        return signupApi(data);
    };

    const login = async data => {
        const response = await loginApi(data);

        cancelSessionCheck();

        setUser(response.data);
        setLoading(false);
        setSessionError("");
        setSessionMessage("");

        return response.data;
    };

    const logout = async () => {
        await logoutApi();

        clearSession();
    };

    const updateUser = updatedUser => {
        setUser(previous => {
            if (!previous || previous.id !== updatedUser.id) {
                return previous;
            }

            return {
                ...previous,
                ...updatedUser
            };
        });
    };

    const clearSessionMessage = () => {
        setSessionMessage("");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                sessionError,
                sessionMessage,
                isAuthenticated: Boolean(user),
                isAdmin: user?.role === "ADMIN",
                signup,
                login,
                logout,
                refreshUser,
                updateUser,
                clearSession,
                clearSessionMessage
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;