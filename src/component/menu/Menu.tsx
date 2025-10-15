import "./menu.scss";
import { Menu } from "../../data";
import { Link } from "react-router-dom";

const menu = () => {
  return (
    <div className="menu">
      {Menu.map((item) => (
        <div className="item" key={item.id}>
          <span className="title">{item.title}</span>
          {item.listItems.map((listItem) => (
            <Link to={listItem.url} className="listItem" key={listItem.id}>
              <img src={listItem.icon} alt="" />
              <span className="listItemTitle">{listItem.title}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
};
export default menu;
