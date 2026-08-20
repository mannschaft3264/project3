import TravelList from "../components/TravelList";
import travelData from "../data/travelData";
import "./Recommended.css";

const Recommended = () => {
    const recommendedData = travelData.filter(
        (item) => item.isRecommended
    );

    return (
        <div className="Recommended">
            <section className="recommended_header">
                <h1>추천 여행 ✨</h1>

                <p>
                    지금 떠나기 좋은 여행지를 만나보세요.
                </p>
            </section>

            <TravelList data={recommendedData} />
        </div>
    );
};

export default Recommended;