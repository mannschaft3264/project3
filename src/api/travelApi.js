import axios from "axios";

export const API_SERVER_HOST = "http://localhost:8081";

const prefix = `${API_SERVER_HOST}/api/travel`;

// 여행 목록 조회
export const getList = async (
    pageParam = { page: 1, size: 10 }
) => {
    const { page, size } = pageParam;

    const response = await axios.get(prefix, {
        params: {
            page,
            size,
        },
    });

    return response.data;
};

// 여행 상세 조회
export const getOne = async (no) => {
    const response = await axios.get(
        `${prefix}/${no}`
    );

    return response.data;
};

// 여행 등록
export const postAdd = async (travel) => {
    const response = await axios.post(
        prefix,
        travel
    );

    return response.data;
};

// 여행 수정
export const putOne = async (travel) => {
    const response = await axios.put(
        `${prefix}/${travel.no}`,
        travel
    );

    return response.data;
};

// 여행 삭제
export const deleteOne = async (no) => {
    const response = await axios.delete(
        `${prefix}/${no}`
    );

    return response.data;
};