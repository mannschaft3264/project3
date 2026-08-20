import { Link } from "react-router-dom";
import "./TravelItem.css";

const TravelItem = ({ item }) => {
    const travelNo =
        item.no ??
        item.id;
        
    const description =
        item.description ??
        item.content ??
        "";

    const region =
        item.region ??
        item.location ??
        "";

    return (
        <div className="TravelItem">
            <Link to={`/travel/${travelNo}`}>

                {item.image && (
                    <img src={item.image} alt={item.title}/>
                )}

                <div className="travel_info">

                    {(region || item.category) && (

                        <div className="travel_category">
                            {region}
                            {region &&
                                item.category &&
                                " · "
                            }
                            {item.category}
                        </div>
                    )}

                    <h3>
                        {item.title}
                    </h3>

                    {description && (
                        <p>
                            {description}
                        </p>
                    )}

                    {item.writer && (

                        <div className="travel_writer">
                            작성자 : {item.writer}
                        </div>
                    )}

                    {item.regDate && (
                        <div className="travel_date">
                            {item.regDate}
                        </div>
                    )}
                </div>
            </Link>
        </div>
    );
};

export default TravelItem;