//import { useNavigate } from "react-router";
//import Button from "../components/Button";
//import Header from "../components/Header";
//import Editor from "../components/Editor";
//import { useContext } from "react";
//import { DiaryDispatchContext } from "../context/DiaryContext";

/*const New = () => {
    const { onCreate } = useContext(DiaryDispatchContext);
    const navigate = useNavigate();

    const goBack = () => {
        navigate(-1);
    };

    const onSubmit = (data) => {
        const { date, content, emotionId } = data;
        onCreate(date, content, emotionId);
        navigate("/", {replace: true});
    };

    return(
        <div>
            <Header title="새 일기 쓰기"
            leftChild={<Button text="<뒤로 가기" onClick={goBack} />} />

            <Editor onSubmit={onSubmit} />
        </div>
    );
};*/

//import { useNavigate } from "react-router-dom";
//import TravelEditor from "../components/TravelEditor";

/*const New = ({ onCreate }) => {
    const navigate = useNavigate();
    const handleSubmit = (destination, date, rating, content) => {

        onCreate(
            destination,
            date,
            rating,
            content
        );

        navigate("/");
    };

    return (
        <div>
            <h1>여행 기록 작성</h1>
            <TravelEditor
                onSubmit={handleSubmit}/>
        </div>
    );
};*/

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { postAdd } from "../api/travelApi";

function New() {

    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [writer, setWriter] = useState("");
    const [content, setContent] = useState("");
    const [location, setLocation] = useState("");
    const [region, setRegion] = useState("제주");
    const [category, setCategory] = useState("자연");
    const [image, setImage] = useState("/images/jeju.jpg");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!title.trim()) {
            alert("제목을 입력해주세요.");
            return;
        }

        if (!writer.trim()) {
            alert("작성자를 입력해주세요.");
            return;
        }

        if (!location.trim()) {
            alert("여행 지역을 입력해주세요.");
            return;
        }

        if (!content.trim()) {
            alert("여행 내용을 입력해주세요.");
            return;
        }

        try {

            setLoading(true);
            setError("");

            const travel = {
                title,
                writer,
                content,
                location,
                region,
                category,
                image
            };

            const no = await postAdd(travel);

            console.log("등록된 여행 번호:", no);

            alert("여행이 등록되었습니다.");

            navigate(`/travel/${no}`);

        } catch (error) {

            console.error(
                "여행 등록 실패:",
                error
            );

            setError(
                "여행 등록에 실패했습니다."
            );

        } finally {

            setLoading(false);

        }
    };

    return (
        <div className="mx-auto max-w-4xl p-6">

            <h1 className="mb-6 text-3xl font-bold">
                새 여행 작성
            </h1>

            {error && (
                <div className="mb-4 rounded border border-red-300 bg-red-50 p-4 text-red-500">
                    {error}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                {/* 제목 */}
                <div>
                    <label className="mb-2 block font-semibold">
                        제목
                    </label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) =>
                            setTitle(e.target.value)
                        }
                        placeholder="여행 제목"
                        className="w-full rounded border p-3"
                    />
                </div>

                {/* 작성자 */}
                <div>
                    <label className="mb-2 block font-semibold">
                        작성자
                    </label>

                    <input
                        type="text"
                        value={writer}
                        onChange={(e) =>
                            setWriter(e.target.value)
                        }
                        placeholder="작성자"
                        className="w-full rounded border p-3"
                    />
                </div>

                {/* 지역 */}
                <div>
                    <label className="mb-2 block font-semibold">
                        지역
                    </label>

                    <select
                        value={region}
                        onChange={(e) => {

                            const value = e.target.value;

                            setRegion(value);
                            setLocation(value);

                            if (value === "제주") {
                                setImage("/images/jeju.jpg");
                            } else if (value === "서울") {
                                setImage("/images/seoul.jpg");
                            } else if (value === "부산") {
                                setImage("/images/busan.jpg");
                            }

                        }}
                        className="w-full rounded border p-3"
                    >

                        <option value="제주">
                            제주
                        </option>

                        <option value="서울">
                            서울
                        </option>

                        <option value="부산">
                            부산
                        </option>

                    </select>
                </div>

                {/* 카테고리 */}
                <div>

                    <label className="mb-2 block font-semibold">
                        카테고리
                    </label>

                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(e.target.value)
                        }
                        className="w-full rounded border p-3"
                    >

                        <option value="자연">
                            자연
                        </option>

                        <option value="관광">
                            관광
                        </option>

                    </select>

                </div>

                {/* 내용 */}
                <div>

                    <label className="mb-2 block font-semibold">
                        여행 내용
                    </label>

                    <textarea
                        value={content}
                        onChange={(e) =>
                            setContent(e.target.value)
                        }
                        placeholder="여행 내용을 입력해주세요."
                        rows="10"
                        className="w-full rounded border p-3"
                    />

                </div>

                {/* 버튼 */}
                <div className="flex gap-3">

                    <button
                        type="submit"
                        disabled={loading}
                        className="rounded bg-blue-500 px-5 py-3 text-white hover:bg-blue-600 disabled:bg-gray-400"
                    >
                        {loading
                            ? "등록 중..."
                            : "여행 등록"}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="rounded bg-gray-500 px-5 py-3 text-white hover:bg-gray-600"
                    >
                        취소
                    </button>

                </div>

            </form>

        </div>
    );
}

export default New;