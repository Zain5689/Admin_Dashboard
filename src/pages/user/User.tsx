import Single from "../../component/single/Single";
import { singleUser } from "../../data";
import "./User.scss";
const User = () => {
  return (
    <div>
      <Single {...singleUser} />
    </div>
  );
};
export default User;
