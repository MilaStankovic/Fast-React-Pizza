import { useFetcher } from "react-router-dom";
import Button from "../../ui/Button";
import { updateOrder } from "../../services/apiRestaurant";
// import PropTypes from "prop-types";

// UpdateOrder.propTypes = {
//     order: PropTypes.array.isRequired,
// };

function UpdateOrder() {
    const fetcher = useFetcher();

    return (
        <fetcher.Form method="PATCH" className="text-right">
            <Button type='primary'>Make priority</Button>

            {/* <div className="hidden">{order}</div> */}
        </fetcher.Form>
    )
}

export default UpdateOrder

export async function action({ request, params }) {
    const data = { priority: true };
    await updateOrder(params.orderId, data);
    <>{request}</>
    return null;
}
