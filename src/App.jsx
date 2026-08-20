/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}*/

//import { useReducer, useRef } from 'react';
//import {Routes, Route} from 'react-router';
//import './App.css';
//import Home from './pages/Home';
//import New from './pages/New';
//import Diary from './pages/Diary';
//import Edit from './pages/Edit';
//import { DiaryDispatchContext, DiaryStateContext } from './context/DiaryContext';

/*const App = () => {
  return (
    <div>
      <h1>나의 일기</h1>
    </div>
  );
};*/

/*const day = new Date();
day.setDate(day.getDate() - 1);

const mockData = [
  {
    id: 0,
    date: day.getTime(),
    content: `오늘은 아침부터 날씨가 무척 맑았다.
    출근길에 들른 카페에서 마신 아이스 아메리카노가 유난히 맛있었다.
    업무는 평소보다 수월하게 끝났고, 퇴근 후에는 오랜만에 공원 산책을 했다.
    바람이 신선해서 기분이 좋았다.
    이런 평범한 하루가 참 감사하게 느껴진다.`,
    emotionId: 1,
  },
  {
    id: 1,
    date: new Date(day).setDate(day.getDate() - 1),
    content: `오늘 책에서 행복은 선택이다라는 문장을 읽었다.
    순간 멈춰서 생각하게 됐다.
    나는 얼마나 행복을 선택하고 있는가?
    불평보다 감사에 집중하려고 노력해야겠다.
    작은 습관 하나가 삶을 바꿀 수 있다는 걸 다시 느낀 하루였다.`,
    emotionId: 2,
  },
  {
    id: 2,
    date: new Date(day).setDate(day.getDate() - 2),
    content: `오늘은 마음이 참 평온했다.
    특별한 일이 있었던 건 아니지만, 모든 게 자연스럽게 흘러가는 느낌이었다.
    이런 날이 자주 있었으면 좋겠다.
    평범함 속에서 감사할 수 있는 마음을 잊지 말자.
    나 자신에게도 고맙다고 말해주고 싶다.`,
    emotionId: 3,
  },
];

function reducer(state, action) {
  switch (action.type) {
    case "CREATE":
      return [action.data, ...state];

    case "UPDATE":
      return state.map((diary) =>
      diary.id === action.data.id
       ? {...action.data}
      : diary
    );

    case "DELETE":
      return state.filter(
        (diary) => diary.id !== action.targetId
    );

    default:
      return state;
  }
}

const App = () => {
  const [data, dispatch] = useReducer(reducer, mockData);
  const idRef = useRef(3);

  const onCreate = (date, content, emotionId) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current,
        date: new Date(date).getTime(),
        content,
        emotionId,
      },
    });
    idRef.current += 1;
  };

  const onUpdate = (targetId, date, content, emotionId) => {
    dispatch({
      type: "UPDATE",
      data: {
        id: targetId,
        date: new Date(date).getTime(),
        content,
        emotionId,
      },
    });
  };

  const onDelete = (targetId) => {
    dispatch({
      type: "DELETE",
      targetId,
    });
  };

  return(
  <DiaryStateContext.Provider value={data}>
    <DiaryDispatchContext.Provider value={{
      onCreate, onUpdate, onDelete,}}>

    <div className='App'>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/new" element={<New />}/>
        <Route path="/diary/:id" element={<Diary />}/>
        <Route path="/edit/:id" element={<Edit onUpdate={onUpdate} />}/>
      </Routes>
      </div>

       </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
     
);
};*/

  /*return(
    <div className='App'>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/new" element={<New />}/>
        <Route path="/diary" element={<Diary />}/>
        <Route path="/edit" element={<Edit />}/>
      </Routes>

      <div className='link-wrapper'>
        <Link to={'/'}>Home</Link>
        <Link to={'/new'}>새 일기</Link>
        <Link to={'/diary'}>읽기</Link>
        <Link to={'/edit'}>수정/삭제</Link>
      </div>
    </div>
  );
};*/

/*import {getEmotionImgById} from './utils/util';

const App = () => {

  return (
    <div>
      <img src={getEmotionImgById(1)} alt="완전 좋음" />
      <img src={getEmotionImgById(2)} alt="좋음" />
      <img src={getEmotionImgById(3)} alt="그럭저럭" />
      <img src={getEmotionImgById(4)} alt="나쁨" />
      <img src={getEmotionImgById(5)} alt="끔찍함" />
    </div>
  );
};*/

//import { useReducer, useRef } from "react";
//import { Routes, Route } from "react-router-dom";
//import Home from "./pages/Home";
//import New from "./pages/New";
//import Travel from "./pages/Travel";
//import Edit from "./pages/Edit";
//import "./App.css";

/*const mockData = [
    {
        id: 0,
        destination: "제주도",
        date: new Date().getTime(),
        rating: 5,
        content: "제주도에서 맛있는 음식도 먹고 아름다운 바다도 구경했다."
    },
    {
        id: 1,
        destination: "부산",
        date: new Date().getTime(),
        rating: 4,
        content: "해운대와 광안리를 구경했다."
    }
];

function reducer(state, action) {
    switch (action.type) {
        case "CREATE":
            return [action.data, ...state];

        case "UPDATE":
            return state.map((travel) =>
                travel.id === action.data.id
                    ? action.data
                    : travel
            );

        case "DELETE":
            return state.filter(
                (travel) => travel.id !== action.targetId
            );

        default:
            return state;
    }
}

function App() {

    const [data, dispatch] = useReducer(reducer, mockData);
    const idRef = useRef(2);
    const onCreate = (destination, date, rating, content) => {

        dispatch({
            type: "CREATE",
            data: {
                id: idRef.current,
                destination,
                date: new Date(date).getTime(),
                rating,
                content
            }
        });

        idRef.current += 1;
    };

    const onUpdate = (targetId, destination, date, rating, content) => {

        dispatch({
            type: "UPDATE",
            data: {
                id: targetId,
                destination,
                date: new Date(date).getTime(),
                rating,
                content
            }
        });
    };

    const onDelete = (targetId) => {

        dispatch({
            type: "DELETE",
            targetId
        });
    };

    return (
        <div className="App">
            <Routes>
                <Route path= "/" element={<Home data={data} />}/>

                <Route path="/new" element={<New onCreate={onCreate} />}/>

                <Route path="/travel/:id" element={<Travel data={data} />}/>

                <Route path="/edit/:id" element={
                        <Edit data={data} onUpdate={onUpdate} onDelete={onDelete}/>}/>
            </Routes>
        </div>
    );
}*/

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import New from "./pages/New";
import Travel from "./pages/Travel";
import Edit from "./pages/Edit";
import TravelDetail from "./pages/TravelDetail";
import Recommended from "./pages/Recommended";
import TravelPostWrite from "./pages/TravelPostWrite";
import TravelPostEdit from "./pages/TravelPostEdit";
//import { useEffect } from "react";
//import { getList } from "./api/travelApi";

function App() {
      /*useEffect(() => {
        getList({ page: 1, size: 10 })
            .then((data) => {
                console.log("여행 목록:", data);
            })
            .catch((error) => {
                console.error("API 오류:", error);
            });
    }, []);*/

    return (
        <div className="App">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/list" element={<Travel />} />
                <Route path="/new" element={<New />} />
                <Route path="/edit/:id" element={<Edit />} />
                <Route path="/travel/:id" element={<TravelDetail />} />
                <Route path="/recommended" element={<Recommended />}/>
                <Route path="/travel/:id/write" element={<TravelPostWrite />}/>
                <Route path="/travel/:travelId/edit/:postId" element={<TravelPostEdit />}/>
            </Routes>
        </div>
    );
}

export default App;


