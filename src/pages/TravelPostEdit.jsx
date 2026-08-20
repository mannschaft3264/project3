//import { useEffect, useState } from "react";
import { useState } from "react";
import { Link, useNavigate, useParams} from "react-router-dom";
import "./TravelPostEdit.css";

const TravelPostEdit = () => {

    const { travelId, postId } = useParams();
    const navigate = useNavigate();

    const savedPosts =
        JSON.parse(localStorage.getItem("travelPosts")) || [];

    const post = savedPosts.find(
        (item) =>
            String(item.id) === String(postId) &&
            Number(item.travelId) === Number(travelId)
    );

     const [title, setTitle] = useState(
        post ? post.title : ""
    );

    const [content, setContent] = useState(
        post ? post.content : ""
    );

        if (!post) {
             return (
            <div className="TravelPostEdit">
                <h2>게시글을 찾을 수 없습니다.</h2>

                <Link to={`/travel/${travelId}`}>
                    여행 상세 페이지로 돌아가기
                </Link>
            </div>
        );
    }
        /*setTitle(post.title);
        setContent(post.content);

    }, [postId, id, navigate]);*/


    const handleSubmit = (e) => {

        e.preventDefault();

        if (!title.trim()) {
            alert("제목을 입력해주세요.");
            return;
        }

        if (!content.trim()) {
            alert("내용을 입력해주세요.");
            return;
        }

        const savedPosts =
            JSON.parse(
                localStorage.getItem("travelPosts")
            ) || [];

        const updatedPosts = savedPosts.map((item) => {
            if (String(item.id) === String(postId)) {
                return {
                    ...item,
                    title: title.trim(),
                    content: content.trim(),
                };
            }
            return item;
        });

        localStorage.setItem(
            "travelPosts",
            JSON.stringify(updatedPosts)
        );

        alert("게시글이 수정되었습니다.");

        navigate(`/travel/${travelId}`);
    };


    return (
        <div className="TravelPostEdit">

            <Link to={`/travel/${travelId}`} className="back_button">
                ← 여행 상세로 돌아가기
            </Link>

            <h1>게시글 수정</h1>

            <form onSubmit={handleSubmit}>

                <div className="form_group">

                    <label>
                        제목
                    </label>

                    <input type="text" value={title}
                        onChange={(e) => setTitle(e.target.value)}/>
                </div>

                <div className="form_group">

                    <label>
                        내용
                    </label>

                    <textarea rows="10" value={content}
                        onChange={(e) => setContent(e.target.value)}/>
                </div>

                <div className="button_group">

                    <Link to={`/travel/${travelId}`} className="cancel_button">
                        취소
                    </Link>

                    <button type="submit" className="submit_button">
                        수정 완료
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TravelPostEdit;