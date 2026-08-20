import { lazy } from "react";

const ListPage = lazy(() =>
    import("../pages/travel/ListPage")
);

const travelRouter = () => {
    return [
        {
            path: "list",
            element: <ListPage />,
        },
    ];
};

export default travelRouter;