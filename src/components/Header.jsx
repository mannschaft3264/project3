import './Header.css';
import { Link } from "react-router-dom";

/*const Header = ({title, leftChild, rightChild}) => {
    return(
        <div className='Header'>
            <div className='header_left'>
                {leftChild}
            </div>

            <div className='header_title'>
                {title}
            </div>

            <div className='header_right'>
                {rightChild}
            </div>
        </div>
    );
};*/

const Header = () => {
    return (
        <header className="Header">
            <div className="header_inner">
                <Link to="/" className="logo">
                    Travel ✈️
                </Link>

                <nav>
                    <Link to="/">홈</Link>
                    <Link to="/">여행지</Link>
                    <Link to="/recommended">추천 여행</Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;