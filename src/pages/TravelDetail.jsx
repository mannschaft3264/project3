/*import { Link, useParams } from "react-router-dom";
import travelData from "../data/travelData";
import "./TravelDetail.css";
import { useEffect, useState } from "react";

const TravelDetail = () => {
    const { id } = useParams();
    const travel = travelData.find(
        (item) => String(item.id) === String(id)
    );

    if (!travel) {
        return (
            <div className="TravelDetail">
                <h2>여행 정보를 찾을 수 없습니다.</h2>

                <Link to="/">
                    홈으로 돌아가기
                </Link>
            </div>
        );
    }

    const [posts, setPosts] = useState([]);

useEffect(() => {
    const savedPosts =
        JSON.parse(localStorage.getItem("travelPosts")) || [];

    const filteredPosts = savedPosts.filter(
        (post) => post.travelId === Number(id)
    );

    setPosts(filteredPosts);
}, [id]);

    return (
        <div className="TravelDetail">

            <Link to="/" className="back_button">
                ← 여행 목록으로
            </Link>

            <article className="detail_card">
                {travel.image && (
                    <img className="detail_image" src={travel.image} alt={travel.title}/>)}

                <div className="detail_content">
                    <h1>{travel.title}</h1>

                    <div className="travel_info">
                        <span>📍 {travel.region}</span>
                        <span>🏷️ {travel.category}</span>
                    </div>

                    <p className="detail_description">
                        {travel.description}
                    </p>

                    <div className="detail_info">
                        <span>
                            지역 : {travel.region}
                        </span>

                        <span>
                            카테고리 : {travel.category}
                        </span>
                    </div>

                    <div className="travel_detail">
                        <h2>여행 소개</h2>

                        <p>
                            {travel.detail}
                        </p>
                    </div>

                    <div className="recommended_places">
                        <h2>추천 여행지</h2>

                        <ul>
                            {travel.places?.map((place, index) => (
                                <li key={index}>
                                    {place}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </article>

            <section className="post_section">

                <div className="post_header">
                    <h2>여행 후기</h2>
                    <Link to={`/travel/${travel.id}/write`} className="write_button">
                        후기 작성하기
                    </Link>
                </div>

               {posts.length === 0 ? (
        <p>아직 작성된 여행 후기가 없습니다.</p>
    ) : (
        <div className="post_list">
            {posts.map((post) => (
                <article
                    className="post_item"
                    key={post.id}
                >
                    <h3>{post.title}</h3>

                    <span>{post.date}</span>

                    <p>{post.content}</p>
                </article>
            ))}
        </div>
    )}

            </section>
        </div>
    );
};*/

/*import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import travelData from "../data/travelData";
import "./TravelDetail.css";

const TravelDetail = () => {
    const { id } = useParams();

    const travel = travelData.find(
        (item) => item.id === Number(id)
    );

    const [posts, setPosts] = useState([]);

    // 게시글 불러오기
    useEffect(() => {
        const savedPosts =
            JSON.parse(localStorage.getItem("travelPosts")) || [];

        const travelPosts = savedPosts.filter(
            (post) =>
                Number(post.travelId) === Number(id)
        );

        setPosts(travelPosts);
    }, [id]);

    // 게시글 삭제
    const handleDeletePost = (postId) => {
        const confirmed = window.confirm(
            "정말 이 게시글을 삭제하시겠습니까?"
        );

        if (!confirmed) {
            return;
        }

        const savedPosts =
            JSON.parse(localStorage.getItem("travelPosts")) || [];

        const updatedPosts = savedPosts.filter(
            (post) => post.id !== postId
        );

        localStorage.setItem(
            "travelPosts",
            JSON.stringify(updatedPosts)
        );

        const currentTravelPosts = updatedPosts.filter(
            (post) =>
                Number(post.travelId) === Number(id)
        );

        setPosts(currentTravelPosts);
    };

    // 여행 정보가 없는 경우
    if (!travel) {
        return (
            <div className="TravelDetail">
                <h2>여행 정보를 찾을 수 없습니다.</h2>

                <Link to="/">
                    홈으로 돌아가기
                </Link>
            </div>
        );
    }

    return (
        <div className="TravelDetail">

            목록으로 돌아가기
            <Link to="/" className="back_button">
                ← 여행 목록으로
            </Link>

            대표 이미지
            <div className="detail_card">

                <img src={travel.image} alt={travel.title} className="detail_image"/>

                <div className="detail_content">
                    <h1>{travel.title}</h1>

                    <p className="detail_description">
                        {travel.description}
                    </p>

                    <div className="detail_info">
                        <span>
                            📍 지역 : {travel.region}
                        </span>

                        <span>
                            🏷️ 카테고리 : {travel.category}
                        </span>
                    </div>
                </div>
            </div>

            여행 상세 설명 
            <section className="detail_section">

                <h2>여행 소개</h2>

                <p className="detail_text">
                    {travel.detail}
                </p>
            </section>

            추천 장소 
            <section className="detail_section">
                <h2>추천 여행지</h2>
                <ul className="place_list">

                    {travel.places.map(
                        (place, index) => (
                            <li key={index}>
                                {place}
                            </li>
                        )
                    )}
                </ul>
            </section>

            여행 게시판 
            <section className="post_section">

                <div className="post_header">

                    <div>
                        <h2>여행 게시판</h2>

                        <p>
                            이 여행에 대한 이야기를 남겨보세요.
                        </p>
                    </div>

                    <Link to={`/travel/${travel.id}/write`} className="write_button">
                        게시글 작성
                    </Link>

                </div>

                게시글 목록 
                <div className="post_list">

                    {posts.length === 0 ? (

                        <p className="empty_post">
                            아직 작성된 게시글이 없습니다.
                        </p>

                    ) : (

                        posts.map((post) => (

                            <div className="post_item" key={post.id}>

                                <h3>
                                    {post.title}
                                </h3>

                                <p className="post_date">
                                    {post.createdAt}
                                </p>

                                <p className="post_content">
                                    {post.content}
                                </p>

                                수정 / 삭제 
                                <div className="post_buttons">

                                    <Link to={`/travel/${travel.id}/edit/${post.id}`} className="post_edit_button">
                                        수정
                                    </Link>

                                    <button className="post_delete_button"
                                        onClick={() => handleDeletePost(post.id)}>
                                        삭제
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
};

export default TravelDetail;*/

import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getOne } from "../api/travelApi";
import travelData from "../data/travelData";
import "./TravelDetail.css";

const TravelDetail = () => {
    const { id } = useParams();
    const [travel, setTravel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchTravel = async () => {
            try {
                setLoading(true);
                setError("");

                const localTravel =
                    travelData.find(
                        (item) =>
                            Number(item.id) ===
                            Number(id)
                    );

                if (localTravel) {
                    console.log(
                        "기존 travelData에서 여행 정보 조회:",
                        localTravel
                    );
                    setTravel(localTravel);
                    return;
                }

                try {
                    const data = await getOne(id);
                    console.log(
                        "백엔드에서 여행 정보 조회:",
                        data
                    );
                    setTravel(data);
                } catch (apiError) {
                    console.error(
                        "백엔드 여행 상세 조회 실패:",
                        apiError
                    );

                    const fallbackTravel =
                        travelData.find(
                            (item) =>
                                Number(item.id) ===
                                Number(id)
                        );

                    if (fallbackTravel) {
                        setTravel(fallbackTravel);
                    } else {
                        throw apiError;
                    }
                }
            } catch (error) {
                console.error(
                    "여행 정보를 불러오는 중 오류 발생:",
                    error
                );

                setError(
                    "여행 정보를 불러오지 못했습니다."
                );

            } finally {
                setLoading(false);
            }
        };
        fetchTravel();
    }, [id]);

    useEffect(() => {
        const savedPosts =
            JSON.parse(
                localStorage.getItem(
                    "travelPosts"
                )
            ) || [];

        const travelPosts =
            savedPosts.filter(
                (post) =>
                    Number(post.travelId) ===
                    Number(id)
            );
        setPosts(travelPosts);
    }, [id]);

    const handleDeletePost = (postId) => {
        const confirmed =
            window.confirm(
                "정말 이 게시글을 삭제하시겠습니까?"
            );

        if (!confirmed) {
            return;
        }

        const savedPosts =
            JSON.parse(
                localStorage.getItem(
                    "travelPosts"
                )
            ) || [];

        const updatedPosts =
            savedPosts.filter(
                (post) =>
                    post.id !== postId
            );

        localStorage.setItem(
            "travelPosts",
            JSON.stringify(updatedPosts)
        );

        const currentTravelPosts =
            updatedPosts.filter(
                (post) =>
                    Number(post.travelId) ===
                    Number(id)
            );

        setPosts(currentTravelPosts);
    };

    if (loading) {
        return (
            <div className="TravelDetail">
                <h2>
                    여행 정보를 불러오는 중입니다...
                </h2>
            </div>
        );
    }

    if (error) {
        return (
            <div className="TravelDetail">
                <h2>
                    {error}
                </h2>
                <Link to="/">
                    홈으로 돌아가기
                </Link>
            </div>
        );
    }

    if (!travel) {
        return (
            <div className="TravelDetail">
                <h2>
                    여행 정보를 찾을 수 없습니다.
                </h2>

                <Link to="/">
                    홈으로 돌아가기
                </Link>
            </div>
        );
    }

    const travelNo =
        travel.no ??
        travel.id;

    const description =
        travel.description ??
        travel.content ??
        "";

    const location =
        travel.location ??
        travel.region ??
        "";

    return (
        <div className="TravelDetail">

            <Link to="/" className="back_button">
                ← 여행 목록으로
            </Link>

         <div className="detail_card">

                {travel.image && (
                    <img src={travel.image} alt={travel.title}
                        className="detail_image"/>
                )}

                <div className="detail_content">
                    <h1>
                        {travel.title}
                    </h1>

                    <div className="detail_info">
                        {location && (
                            <span>
                                📍 위치 : {location}
                            </span>
                        )}
                        {travel.writer && (
                            <span>
                                👤 작성자 : {travel.writer}
                            </span>
                        )}
                        {travel.regDate && (
                            <span>
                                📅 작성일 : {travel.regDate}
                            </span>
                        )}
                        {travel.category && (
                            <span>
                                🏷️ 카테고리 : {travel.category}
                            </span>
                        )}
                    </div>

                    <p className="detail_description">
                        {description}
                    </p>

                    {travel.places &&
                        travel.places.length > 0 && (
                            <div className="travel_places">
                                <h3>
                                    📍 추천 여행지
                                </h3>

                                <ul>
                                    {travel.places.map(
                                        (place, index) => (
                                            <li key={`${place}-${index}`}>
                                                {place}
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>
                        )}
                </div>
            </div>

            <section className="post_section">
                <div className="post_header">
                    <div>
                        <h2>
                            여행 게시판
                        </h2>
                        <p>
                            이 여행에 대한 이야기를
                            남겨보세요.
                        </p>

                    </div>

                    <Link to={`/travel/${travelNo}/write`} className="write_button">
                        게시글 작성
                    </Link>
                </div>

                <div className="post_list">
                    {posts.length === 0 ? (
                        <p className="empty_post">
                            아직 작성된 게시글이 없습니다.
                        </p>
                    ) : (
                        posts.map((post) => (
                            <div className="post_item" key={post.id}>
                                <h3>
                                    {post.title}
                                </h3>

                                <p className="post_date">
                                    {post.createdAt}
                                </p>

                                <p className="post_content">
                                    {post.content}
                                </p>

                                <div className="post_buttons">
                                    <Link to={`/travel/${travelNo}/edit/${post.id}`} className="post_edit_button">
                                        수정
                                    </Link>

                                    <button className="post_delete_button"
                                        onClick={() =>
                                            handleDeletePost(
                                                post.id)}>
                                        삭제
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
};

export default TravelDetail;