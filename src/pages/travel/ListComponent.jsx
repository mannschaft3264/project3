import { useEffect, useState } from "react";
import { getList } from "../../api/travelApi";

const initState = {
    dtoList: [],
    pageRequestDTO: {
        page: 1,
        size: 10,
    },
    totalCount: 0,
    current: 1,
    next: false,
    nextPage: 11,
    pageNumberList: [],
    prev: false,
    prevPage: 0,
    totalPage: 0,
};

const ListComponent = () => {

    const [serverData, setServerData] = useState(initState);

    useEffect(() => {
        getList({
            page: 1,
            size: 10,
        }).then((data) => {
            console.log("travel list:", data);
            setServerData(data);
        });
    }, []);

    return (
        <div className="p-6">

            <h1 className="mb-6 text-3xl font-bold">
                여행 게시판
            </h1>

            <div className="border">

                {serverData.dtoList.map((travel) => (
                    <div
                        key={travel.no}
                        className="border-b p-4"
                    >
                        <div className="text-xl font-bold">
                            {travel.title}
                        </div>

                        <div className="text-gray-600">
                            작성자: {travel.writer}
                        </div>

                        <div>
                            여행지: {travel.location}
                        </div>

                        <div className="mt-2">
                            {travel.content}
                        </div>
                    </div>
                ))}

            </div>

            <div className="mt-4">
                총 게시글 수: {serverData.totalCount}
            </div>

        </div>
    );
};

export default ListComponent;