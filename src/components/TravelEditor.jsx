import { useState } from "react";

const TravelEditor = ({ initData, onSubmit }) => {

    const [destination, setDestination] =
        useState(initData?.destination || "");

    const [date, setDate] =
        useState(
            initData
                ? new Date(initData.date)
                    .toISOString()
                    .slice(0, 10)
                : ""
        );

    const [rating, setRating] =
        useState(initData?.rating || 1);

    const [content, setContent] =
        useState(initData?.content || "");

    const handleSubmit = () => {

        onSubmit(
            destination,
            date,
            rating,
            content
        );
    };

    return (
        <div>
            <div>
                <label>여행지</label>
                <input
                    value={destination}
                    onChange={(e) =>
                        setDestination(e.target.value)}/>
            </div>

            <div>
                <label>여행 날짜</label>
                <input type="date" value={date}
                    onChange={(e) =>
                        setDate(e.target.value)}/>
            </div>

            <div>
                <label>별점</label>
                <select
                    value={rating}
                    onChange={(e) =>
                        setRating(Number(e.target.value))}>
                    <option value={1}>⭐</option>
                    <option value={2}>⭐⭐</option>
                    <option value={3}>⭐⭐⭐</option>
                    <option value={4}>⭐⭐⭐⭐</option>
                    <option value={5}>⭐⭐⭐⭐⭐</option>
                </select>
            </div>

            <div>
                <label>여행 후기</label>
                <textarea
                    value={content}
                    onChange={(e) =>
                        setContent(e.target.value)}/>
            </div>

            <button onClick={handleSubmit}>
                저장
            </button>
        </div>
    );
};

export default TravelEditor;