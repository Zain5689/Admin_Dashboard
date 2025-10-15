import Single from "../../component/single/Single";
import { singleProduct } from "../../data";
import "./Product.scss";
const Product = () => {
  return (
    <div>
      <Single {...singleProduct} />
    </div>
  );
};
export default Product;
