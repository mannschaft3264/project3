import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import travelData from "../data/travelData";
import "./TravelPostWrite.css";

const TravelPostWrite = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const travel = travelData.find(
        (item) => item.id === Number(id)
    );

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    if (!travel) {
        return (
            <div className="TravelPostWrite">
                <h2>여행 정보를 찾을 수 없습니다.</h2>

                <Link to="/">
                    홈으로 돌아가기
                </Link>
            </div>
        );
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            alert("제목과 내용을 입력해주세요.");
            return;
        }

        const savedPosts =
            JSON.parse(localStorage.getItem("travelPosts")) || [];

        // 고유 ID 생성
        const newPostId =
            `${Date.now()}-${Math.random().toString(36).slice(2)}`;

        const newPost = {
            id: newPostId,
            travelId: Number(id),
            title: title.trim(),
            content: content.trim(),
            createdAt: new Date().toLocaleString(),
        };

        // 기존 데이터에서도 동일 ID가 있는지 확인
        const exists = savedPosts.some(
            (post) => String(post.id) === String(newPost.id)
        );

        if (exists) {
            alert("게시글 ID가 중복되었습니다. 다시 시도해주세요.");
            return;
        }

        const updatedPosts = [
            ...savedPosts,
            newPost
        ];

        localStorage.setItem(
            "travelPosts",
            JSON.stringify(updatedPosts)
        );

        console.log("저장된 게시글:", newPost);
        console.log("전체 게시글:", updatedPosts);

        navigate(`/travel/${id}`);
    };

    return (
        <div className="TravelPostWrite">

            <Link to={`/travel/${id}`} className="back_button">
                ← 여행 상세로 돌아가기
            </Link>

            <h1>{travel.title}</h1>

            <h2>여행 게시글 작성</h2>

            <form onSubmit={handleSubmit}>

                <div className="form_group">

                    <label>
                        제목
                    </label>

                    <input type="text" value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="게시글 제목을 입력해주세요"/>
                </div>

                <div className="form_group">

                    <label>
                        내용
                    </label>

                    <textarea value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="여행에 대한 이야기를 작성해주세요" rows="10"/>
                </div>

                <div className="button_group">

                    <Link to={`/travel/${id}`} className="cancel_button">
                        취소
                    </Link>

                    <button type="submit" className="submit_button">
                        게시글 등록
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TravelPostWrite;