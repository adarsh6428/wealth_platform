# React + TypeScript

```js

// Query for get => because we are fetching data from server
    const [data, setData] = useState({})
    const mockApiMutation = useQuery(
        [],
        () =>
            authAxios.get<{
                inputJson: { hi: string }
                outputJson: { hi: string }
            }>(getApiUrl('postGoalsForCustomer', { customerId }), data),
        {
            onSuccess: ({ data }) => {},
            onError: () => {},
        }
    )

    mockApiQuery.isLoading = true // on first api call
    mockApiQuery.isFetching = true // on every api call

    mockApiQuery.refetch()
    mockApiQuery.isRefetching = true // on every refetch api call

    // Mutation for post, put, delete => because we are mutating data on server
    const mockApiMutation = useMutation(
        ['postGoalsForCustomer'],
        (data: { abc: string }) =>
            authAxios.post<{
                inputJson: { hi: string }
                outputJson: { hi: string }
            }>(getApiUrl('postGoalsForCustomer', { customerId }), data),
        {
            onSuccess: ({ data }) => {},
            onError: () => {},
        }
    )
   const handelSubmit = () => {
        mockApiMutation.mutate({
            hi: 'hello',
        })
    }

```
