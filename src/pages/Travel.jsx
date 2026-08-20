//import { useParams, Link } from "react-router-dom";

/*const Travel = ({ data }) => {
    const { id } = useParams();
    const travel = data.find(
        (item) => item.id === Number(id)
    );

    if (!travel) {
        return <div>여행 기록을 찾을 수 없습니다.</div>;
    }

    return (
        <div>
            <h1>{travel.destination}</h1>

            <p>
                날짜 :
                {new Date(travel.date).toLocaleDateString()}
            </p>

            <p>
                별점 : {"⭐".repeat(travel.rating)}
            </p>

            <p>
                {travel.content}
            </p>

            <Link to={`/edit/${travel.id}`}>
                수정 / 삭제
            </Link>
        </div>
    );
};*/

/*import { useParams } from "react-router-dom";

function Travel() {
    const { id } = useParams();

    return (
        <div>
            <h1>여행 상세</h1>
            <p>여행 번호: {id}</p>
        </div>
    );
}

export default Travel;*/

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getList } from "../api/travelApi";
import TravelList from "../components/TravelList";

function Travel() {
    const navigate = useNavigate();

    const [travelList, setTravelList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTravelList = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getList({
                    page: 1,
                    size: 10,
                });

                console.log("여행 목록:", data);

                setTravelList(data.dtoList || []);
            } catch (error) {
                console.error(
                    "여행 목록 조회 실패:",
                    error
                );

                setError(
                    "여행 목록을 불러오지 못했습니다."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTravelList();
    }, []);

    return (
        <div className="mx-auto max-w-6xl p-6">

            <div className="mb-6 flex items-center justify-between">

                <h1 className="text-3xl font-bold">
                    여행 목록
                </h1>

                <button
                    type="button"
                    onClick={() => navigate("/new")}
                    className="rounded bg-blue-500 px-5 py-3 text-white hover:bg-blue-600"
                >
                    여행 등록
                </button>

            </div>

            {/* 로딩 */}
            {loading && (
                <div className="rounded border p-10 text-center">
                    여행 정보를 불러오는 중입니다...
                </div>
            )}

            {/* 에러 */}
            {!loading && error && (
                <div className="rounded border p-10 text-center text-red-500">
                    {error}
                </div>
            )}

            {/* 목록 */}
            {!loading && !error && (
                <>
                    {travelList.length === 0 ? (
                        <div className="rounded border p-10 text-center">
                            등록된 여행 정보가 없습니다.
                        </div>
                    ) : (
                        <TravelList data={travelList} />
                    )}
                </>
            )}

        </div>
    );
}

export default Travel;