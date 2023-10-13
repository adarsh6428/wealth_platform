type ApiArgs = Record<string, string>
const routes = (apiArgs?: ApiArgs) => ({
    mockGetApi: `/todos/${apiArgs?.id}`,
    mockPostApi: `/todos/${apiArgs?.id}`,
})

export type SupportedApiRoutes = keyof ReturnType<typeof routes>

export const getApiUrl = (key: SupportedApiRoutes, apiArgs?: ApiArgs) =>
    routes(apiArgs)[key]
