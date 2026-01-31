import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import * as TanstackQuery from "./integrations/tanstack-query/root-provider";

// Import the generated route tree
import { routeTree } from "./routeTree.gen";

// Create a new router instance
export const getRouter = () => {
	const rqContext = TanstackQuery.getContext();

	const router = createRouter({
		context: {
			...rqContext,
		},

		defaultPreload: "intent",
		routeTree,
	});

	setupRouterSsrQueryIntegration({
		queryClient: rqContext.queryClient,
		router,
	});

	return router;
};
