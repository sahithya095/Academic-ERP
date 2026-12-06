
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8081/api",
});

export const login = async (username, password) => {
    await api.get("/courses", {
        auth: {
            username,
            password,
        },
    });

    // Keep credentials in memory for this browser session.
    api.defaults.auth = {
        username,
        password,
    };

    return true;
};

export const logout = () => {
    api.defaults.auth = null;
};

const STUDENT_ID = 1;

export const getAllCourses = async () => {
    const response = await api.get("/courses");
    return response.data;
};

export const getSelectedCourses = async () => {
    const response = await api.get(
        `/students/${STUDENT_ID}/selected-courses`
    );
    return response.data;
};

export const selectCourse = async (courseId) => {
    const response = await api.post(
        `/students/${STUDENT_ID}/select/${courseId}`
    );
    return response.data;
};

export const removeCourse = async (courseId) => {
    const response = await api.delete(
        `/students/${STUDENT_ID}/remove/${courseId}`
    );
    return response.data;
};

export const finalizeSelection = async () => {
    const response = await api.post(
        `/students/${STUDENT_ID}/finalize`
    );
    return response.data;
};
