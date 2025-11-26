// import { HiOutlineTrash } from "react-icons/hi";
// import SetQuantity from "./SetQuantity";
// import { useDispatch } from "react-redux";
// import {
//   decreaseCartQuantity,
//   increaseCartQuantity,
//   removeFromCart
// } from "../../store/actions";
// import toast from "react-hot-toast";
// import { formatPrice } from "../../utils/formatPrice";
// import truncateText from "../../utils/truncateText";

// const ItemContent = ({
//   productId,
//   productName,
//   image,
//   description,
//   quantity, 
//   price,
//   discount,
//   specialPrice,
//   cartId,
// }) => {

//   const dispatch = useDispatch();

//   // Increase quantity
//   const handleQtyIncrease = () => {
//     dispatch(increaseCartQuantity({ productId }, toast));
//   };

//   // Decrease quantity
//   const handleQtyDecrease = () => {
//     dispatch(decreaseCartQuantity({ productId }));
//   };

//   const handleRemove = () => {
//     dispatch(
//       removeFromCart(
//         {
//           productId,
//           productName,
//           image,
//           description,
//           specialPrice,
//           price,
//         },
//         toast
//       )
//     );
//   };

//   return (
//     <div className="grid md:grid-cols-5 grid-cols-4 md:text-md text-sm gap-4 items-center border border-slate-200 rounded-md lg:px-4 py-4 p-2">
      
//       {/* PRODUCT INFO */}
//       <div className="md:col-span-2 justify-self-start flex flex-col gap-2">
//         <h3 className="lg:text-[17px] text-sm font-semibold text-slate-600">
//           {truncateText(productName)}
//         </h3>

//         <div className="md:w-36 sm:w-24 w-12">
//           <img
//             src={`${import.meta.env.VITE_BACK_END_URL}/images/${image}`}
//             alt={productName}
//             className="md:h-36 sm:h-24 h-12 w-full object-cover rounded-md"
//           />

//           <button
//             onClick={handleRemove}
//             className="flex items-center font-semibold space-x-2 px-4 py-1 mt-3 text-xs border border-rose-600 text-rose-600 rounded-md hover:bg-red-50 transition-colors duration-200"
//           >
//             <HiOutlineTrash size={16} className="text-rose-600" />
//             Remove
//           </button>
//         </div>
//       </div>

//       {/* PRICE */}
//       <div className="justify-self-center lg:text-[17px] text-sm text-slate-600 font-semibold">
//         {formatPrice(Number(specialPrice))}
//       </div>

//       {/* QUANTITY */}
//       <div className="justify-self-center">
//         <SetQuantity
//           quantity={quantity}
//           cardCounter={true}
//           handeQtyIncrease={handleQtyIncrease}
//           handleQtyDecrease={handleQtyDecrease}
//         />
//       </div>

//       {/* TOTAL */}
//       <div className="justify-self-center lg:text-[17px] text-sm text-slate-600 font-semibold">
//         {formatPrice(quantity * Number(specialPrice))}
//       </div>
//     </div>
//   );
// };

// export default ItemContent;
import { HiOutlineTrash } from "react-icons/hi";
import SetQuantity from "./SetQuantity";
import { useDispatch } from "react-redux";
import {
  decreaseCartQuantity,
  increaseCartQuantity,
  removeFromCart
} from "../../store/actions";
import toast from "react-hot-toast";
import { formatPrice } from "../../utils/formatPrice";
import truncateText from "../../utils/truncateText";

const ItemContent = ({
  productId,
  productName,
  image,
  description,
  quantity,
  price,
  discount,
  specialPrice,
  cartId,
}) => {

  const dispatch = useDispatch();

  const handleQtyIncrease = () => {
    dispatch(increaseCartQuantity({ productId }, toast));
  };

  const handleQtyDecrease = () => {
    dispatch(decreaseCartQuantity({ productId }));
  };

  const removeItem = () => {
    dispatch(
      removeFromCart(
        {
          productId,
          productName,
          image,
          description,
          specialPrice,
          price,
        },
        toast
      )
    );
  };

  return (
    <div className="grid md:grid-cols-5 grid-cols-4 md:text-md text-sm gap-4 items-center border border-slate-200 rounded-md lg:px-4 py-4 p-2">
      
      {/* PRODUCT INFO */}
      <div className="md:col-span-2 justify-self-start flex flex-col gap-2">
        <h3 className="lg:text-[17px] text-sm font-semibold text-slate-600">
          {truncateText(productName)}
        </h3>

        <div className="md:w-36 sm:w-24 w-12">
          <img
            src={`${import.meta.env.VITE_BACK_END_URL}/images/${image}`}
            alt={productName}
            className="md:h-36 sm:h-24 h-12 w-full object-cover rounded-md"
          />

          <button
            onClick={removeItem}
            className="flex items-center font-semibold space-x-2 px-4 py-1 mt-3 text-xs border border-rose-600 text-rose-600 rounded-md hover:bg-red-50"
          >
            <HiOutlineTrash size={16} className="text-rose-600" />
            Remove
          </button>
        </div>
      </div>

      {/* PRICE */}
      <div className="justify-self-center lg:text-[17px] text-sm text-slate-600 font-semibold">
        {formatPrice(Number(specialPrice))}
      </div>

      {/* QUANTITY */}
      <div className="justify-self-center">
        <SetQuantity
          quantity={quantity}
          cardCounter={true}
          handeQtyIncrease={handleQtyIncrease}
          handleQtyDecrease={handleQtyDecrease}
        />
      </div>

      {/* TOTAL */}
      <div className="justify-self-center lg:text-[17px] text-sm text-slate-600 font-semibold">
        {formatPrice(quantity * Number(specialPrice))}
      </div>
    </div>
  );
};

export default ItemContent;
