//import { useContext } from "react";
//import { useParams, useNavigate } from "react-router";
//import useDiary from "../hooks/useDiary";
//import Button from "../components/Button";
//import Header from "../components/Header";
//import Editor from "../components/Editor";
//import { DiaryDispatchContext } from "../context/DiaryContext";

/*const Edit = ({ onUpdate }) => {
    const { id } = useParams();
    const data = useDiary(id);
    const navigate = useNavigate();
    const { onDelete } = useContext(DiaryDispatchContext);

    const goBack = () => {
        navigate(-1);
    };

    const onClickDelete = () => {
        if (window.confirm("일기를 정말 삭제할까요? 다시 복구되지 않아요!")) {
            onDelete(Number(id));
            navigate("/", {replace: true});
        }
    };

    const onSubmit = (data) => {
        if (window.confirm("일기를 정말 수정할까요?")) {
            const { date, content, emotionId } = data;
            onUpdate(Number(id), date, content, emotionId);
            navigate("/", {replace: true });
        }
    };

    if (!data) {
        return <div>일기를 불러오는 중...</div>;
    }

    return(
        <div>
            <Header title="읽기 수정하기"
            leftChild={<Button text="<뒤로 가기" onClick={goBack} />}
            rightChild={<Button text="삭제하기" type="negative" onClick={onClickDelete}/>} />

            <Editor initData={data} onSubmit={onSubmit} /> 
        </div>
    );
};*/

//import { useNavigate, useParams } from "react-router-dom";
//import TravelEditor from "../components/TravelEditor";

/*const Edit = ({ data, onUpdate, onDelete }) => {
    const { id } = useParams();
    const navigate = useNavigate();

    const travel = data.find(
        (item) => item.id === Number(id)
    );

    if (!travel) {
        return <div>여행 기록을 찾을 수 없습니다.</div>;
    }

    const handleSubmit = (
        destination,
        date,
        rating,
        content
    ) => {
        onUpdate(
            travel.id,
            destination,
            date,
            rating,
            content
        );
        navigate(`/travel/${travel.id}`);
    };

    const handleDelete = () => {
        if (window.confirm("정말 삭제하시겠습니까?")) {
            onDelete(travel.id);
            navigate("/");
        }
    };

    return (
        <div>
            <h1>여행 기록 수정</h1>
            <TravelEditor
                initData={travel}
                onSubmit={handleSubmit}/>

            <button onClick={handleDelete}>
                삭제
            </button>
        </div>
    );
};*/

import { useParams } from "react-router-dom";

function Edit() {
    const { id } = useParams();

    return (
        <div>
            <h1>여행 수정</h1>
            <p>수정할 여행 번호: {id}</p>
        </div>
    );
}

export default Edit;

