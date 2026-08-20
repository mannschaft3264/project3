import TravelItem from "./TravelItem";
import "./TravelList.css";

const TravelList = ({ data = [] }) => {
    return (
        <div className="TravelList">
            {data.map((item, index) => (
                <TravelItem
                    key={`travel-${item.no ?? item.id ?? index}-${index}`}
                    item={item}
                />
            ))}
        </div>
    );
};

export default TravelList;