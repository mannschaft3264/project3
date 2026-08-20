//import { useState, useMemo, useContext } from 'react';
//import { DiaryStateContext } from '../context/DiaryContext';
//import Button from '../components/Button';
//import Header from '../components/Header';
//import DiaryList from '../components/DiaryList';
//import { getMonthRangeByDate } from '../utils/util';

/*const Home = () => {
    return(
        <div>
            Home 페이지<br />
            <Button text={"버튼 텍스트"}
            onClick={() => {
                alert("버튼 클릭");
            }} />

            <Button type="positive" text={"긍정 버튼"}
            onClick={() => {
                alert("positive 버튼");
            }}/>

            <Button type="negative" text={"부정 버튼"}
            onClick={() => {
                alert("negative 버튼");
            }}/>
        </div>
    );
};*/

/*const Home = () => {
    return (
        <div>
            <Header title={"Home"} leftChild={<Button
                type="positive" text={"긍정 버튼"}
                onClick={() => {
                    alert("positive 버튼");
                }}/>
            }

            rightChild={<Button type="negative" text={"부정 버튼"}
        onClick={() => {
            alert("negative 버튼");
        }}/>
    }
    />
        </div>
    );
};*/

//import Editor from '../components/Editor';

/*const Home = () => {
    return (
        <div>
            <Editor initData={{date: new Date().getTime(),
                emotionId: 1, content: "이전에 작성했던 일기",
            }} onSubmit={() => {
                alert("작성 완료");}} />
        </div>
    );
};*/

/*const Home = () => {
    const data = useContext(DiaryStateContext);
    const [pivotDate, setPivotDate] = useState(new Date());

    const headerTitle = `${pivotDate.getFullYear()}년 ${pivotDate.getMonth() + 1}월`;

    const filteredData = useMemo(() => {
        const { beginTimeStamp, endTimeStamp } =
        getMonthRangeByDate(pivotDate);

        return data.filter((diary) =>
        diary.date >= beginTimeStamp && diary.date <= endTimeStamp
    );
    }, [data, pivotDate]);

    const onIncreaseMonth = () => {
        setPivotDate((pivotDate) =>
        new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1)
    );
    };

    const onDecreaseMonth = () => {
        setPivotDate((pivotDate) =>
        new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1)
        );
    };

    return (
        <div>
            <Header title={headerTitle}
            leftChild={<Button text={"<"} onClick={onDecreaseMonth}/>}
            rightChild={<Button text={">"} onClick={onIncreaseMonth}/>}/>

            <DiaryList data={filteredData} />
        </div>
    );
};*/

//import { Link } from "react-router-dom";
//import TravelList from "../components/TravelList";
//import travelData from "../data/travelData";
//import "./Home.css";
//import { useState, useMemo } from "react";
//import Header from "../components/Header";
//import { getList } from "../api/travelApi";
//import travelData from "../data/travelData";


/*const Home = () => {
    const [search, setSearch] = useState("");
    const [region, setRegion] = useState("전체");
    const [category, setCategory] = useState("전체");*/
    //const [travelList, setTravelList] = useState([]);
    //const [loading, setLoading] = useState(true);
    //const [error, setError] = useState("");

    /*useEffect(() => {

        setLoading(true);

        getList({ page: 1, size: 10 })
            .then((data) => {

                console.log("여행 목록:", data);

                setTravelList(data.dtoList || []);
            })
            .catch((error) => {

                console.error("여행 목록 조회 실패:", error);

                setError("여행 목록을 불러오지 못했습니다.");

            })
            .finally(() => {
                setLoading(false);
            });

    }, []);*/

   /*const regionList = useMemo(() => {
        return [
            ...new Set(
                travelData.map((item) => item.region)
            )
        ];
    }, []);*/

    // 카테고리 목록 자동 생성
    /*const categoryList = useMemo(() => {
        return [...new Set(travelData.map((item) => item.category))];
    }, []);*/

    /*const categoryList = useMemo(() => {
        return [
            ...new Set(
                travelData.map((item) => item.category)
            )
        ];
    }, []);

    const filteredData = useMemo(() => {
    return travelList.filter((item) => {
        const matchesSearch =
            item.title.toLowerCase().includes(search.toLowerCase());

        const matchesRegion =
            region === "전체" || item.region === region;

        const matchesCategory =
            category === "전체" || item.category === category;

        return matchesSearch && matchesRegion && matchesCategory;  
    });
}, [search, region, category]);*/

     /*const recommendedData = travelData.filter(
        (item) => item.isRecommended
    );*/

    /*return (
    <div className="Home">
        <Header />

        <section className="home_header">
            <h1>여행을 떠나보세요 ✈️</h1>

            <p>
                새로운 장소와 특별한 경험을 찾아보세요.
            </p>

            <input
                type="text"
                placeholder="여행지를 검색해보세요"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </section>

         {loading && (
                <p>여행 정보를 불러오는 중입니다...</p>
            )}


            {error && (
                <p>{error}</p>
            )}


            {!loading && !error && (
                <TravelList data={filteredData} />
            )}
        
        <section className="filter_wrapper">

                //지역
                <select value={region}
                onChange={(e) => setRegion(e.target.value)}>
                    <option value="전체">전체 지역</option>

                    {regionList.map((regionName, index) => (
                        <option key={`${regionName}-${index}`} value={regionName}>
                            {regionName}
                        </option>
                    ))}
                </select>
            </section>
        </div>
    );
};*/

//export default Home;

import { useState, useMemo, useEffect } from "react";
import TravelList from "../components/TravelList";
import travelData from "../data/travelData";
import Header from "../components/Header";
import { getList } from "../api/travelApi";

import "./Home.css";

const Home = () => {

    const [search, setSearch] = useState("");
    const [region, setRegion] = useState("전체");
    const [category, setCategory] = useState("전체");
    const [serverData, setServerData] = useState([]);

    // 백엔드 데이터 조회
    useEffect(() => {
        const fetchTravelList = async () => {
            try {
                const data = await getList({
                    page: 1,
                    size: 10
                });

                console.log("백엔드 여행 목록:", data);
                setServerData(data.dtoList || []);
            } catch (error) {
                console.error(
                    "백엔드 여행 목록 조회 실패:",
                    error
                );
                setServerData([]);
            }
        };

        fetchTravelList();

    }, []);

    const allTravelData = useMemo(() => {

        const convertedServerData = serverData.map(
            (item) => {

                return {
                    ...item,
                    id: item.no,
                    description: item.description || item.content,
                    region: item.region || item.location,
                    category: item.category || "기타",
                    image: item.image || "/images/travel-default.jpg"
                };
            }
        );

        return [
            ...travelData,
            ...convertedServerData
        ];

    }, [serverData]);

    const regionList = useMemo(() => {

        return [
            ...new Set(
                allTravelData
                    .map((item) => item.region)
                    .filter(Boolean)
            )
        ];

    }, [allTravelData]);

    const categoryList = useMemo(() => {
        return [
            ...new Set(
                allTravelData
                    .map((item) => item.category)
                    .filter(Boolean)
            )
        ];

    }, [allTravelData]);

    const filteredData = useMemo(() => {

        return allTravelData.filter((item) => {

            const title =
                item.title || "";

            const description =
                item.description ||
                item.content ||
                "";

            const matchesSearch =
                title
                    .toLowerCase()
                    .includes(search.toLowerCase())
                ||
                description
                    .toLowerCase()
                    .includes(search.toLowerCase());


            const matchesRegion =
                region === "전체" ||
                item.region === region;


            const matchesCategory =
                category === "전체" ||
                item.category === category;


            return (
                matchesSearch &&
                matchesRegion &&
                matchesCategory
            );
        });
    }, [
        allTravelData,
        search,
        region,
        category
    ]);

    return (
        <div className="Home">
            <Header />
            <section className="home_header">
                <h1>
                    여행을 떠나보세요 ✈️
                </h1>
                <p>
                    새로운 장소와 특별한 경험을 찾아보세요.
                </p>

                <input type="text" placeholder="여행지를 검색해보세요"
                    value={search} onChange={(e) =>
                        setSearch(e.target.value)}/>
            </section>

            <section className="filter_wrapper">

                <select value={region}
                    onChange={(e) =>
                        setRegion(e.target.value)}>

                    <option value="전체">
                        전체 지역
                    </option>

                    {regionList.map(
                        (regionName) => (

                            <option key={regionName} value={regionName}>
                                {regionName}
                            </option>
                        )
                    )}
                </select>

                <select value={category}
                    onChange={(e) =>
                        setCategory(e.target.value)}>

                    <option value="전체">
                        전체 카테고리
                    </option>


                    {categoryList.map(
                        (categoryName) => (

                            <option key={categoryName} value={categoryName}>
                                {categoryName}
                            </option>
                        )
                    )}
                </select>
            </section>

            <TravelList data={filteredData}/>
        </div>
    );
};


export default Home;