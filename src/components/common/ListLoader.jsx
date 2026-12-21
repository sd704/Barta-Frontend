import LoadingDots from "./LoadingDots";
import cn from "../../utils/cn";

// Loading dots centred in the space a list will fill, for a list that has no data yet (the page around it stays)
const ListLoader = ({ className }) => {
    return (
        <div className={cn("grid min-h-64 place-items-center", className)}>
            <LoadingDots />
        </div>
    );
}

export default ListLoader;
