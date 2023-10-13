type ApiArgs = Record<string, string>
const routes = (apiArgs?: ApiArgs) => ({
    // for reference ================
    mockGetApi: `/todos/${apiArgs?.id}`,
    mockPostApi: `/todos/${apiArgs?.id}`,
    getGoalForCustomer: `/${apiArgs?.customerId}/goals`,
    postGoalsForCustomer: `/${apiArgs?.customerId}/goals`,
    // ================
})

export type SupportedApiRoutes = keyof ReturnType<typeof routes>

export const getApiUrl = (key: SupportedApiRoutes, apiArgs?: ApiArgs) =>
    routes(apiArgs)[key]
