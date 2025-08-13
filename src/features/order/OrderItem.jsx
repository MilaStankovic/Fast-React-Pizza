import { formatCurrency } from "../../utils/helpers";
import PropTypes from "prop-types";

OrderItem.propTypes = {
  item: PropTypes.object.isRequired,
  isLoadingIngredients: PropTypes.bool.isRequired,
  ingredients: PropTypes.array.isRequired
};

// function OrderItem() {
function OrderItem({ item, isLoadingIngredients, ingredients }) {
  // eslint-disable-next-line no-undef
  const { quantity, name, totalPrice } = item;

  return (
    <li className="py-3 space-y-1">
      <div className="flex items-center justify-between gap-4 text-sm">
        <p>
          <span className="font-bold">{quantity}&times;</span> {name}
        </p>
        <p className="font-bold">{formatCurrency(totalPrice)}</p>
      </div>
      <p className="text-sm capitalize italic text-stone-500">
        {isLoadingIngredients ? "Loading..." : ingredients.join(', ')}
      </p>

      <div className="hidden">{isLoadingIngredients}{ingredients}</div>
    </li>
  );
}

export default OrderItem;
