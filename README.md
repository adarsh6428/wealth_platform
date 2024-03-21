# React + TypeScript

Deploying a React app to Google Cloud Platform (GCP) can be done through various services, but a common method is using Google App Engine, a platform as a service (PaaS) that automates the deployment, scaling, and management of applications. Here's a step-by-step guide to deploying a React app to GCP using Google App Engine:

### Prerequisites:

-   Ensure you have a Google Cloud account and a project set up.
-   Install Node.js and npm (Node Package Manager) on your local machine.
-   Install the Google Cloud SDK.
-   Have a React app ready for deployment.

### One Step Google App Engine Deploy

```
npm run deploy:gae
```

### Step 1: Prepare Your React App

1. **Build Your React App:**

    - Navigate to your app directory in the terminal.
    - Run `npm run build` to create a production build of your app.

2. **Create an App Engine Configuration File:**
    - In the root of your project, create a file named `app.yaml`.
    - Adjust resource and scaling options based on your needs.

### Step 2: Authenticate and Set Project

1. **Authenticate with GCP:**

    - Open your terminal and run `gcloud auth login`.
    - Follow the prompts to authenticate using your Google account.

2. **Set Your Project:**
    - Run `gcloud config set project [YOUR_PROJECT_ID]`, replacing `[YOUR_PROJECT_ID]` with your actual project ID.

### Step 3: Deploy to App Engine

1. **Deploy Your Application:**

    - Run `gcloud app deploy app.yaml` from your project directory.
    - Confirm the settings and wait for the deployment to finish.

2. **Open Your Application:**
    - Once deployed, run `gcloud app browse` to open your deployed app in the browser.

### Step 4: Monitor Your Application

-   **Access the GCP Console:**
    -   Go to the GCP Console in your browser.
    -   Navigate to the 'App Engine' section to monitor your app's performance, view logs, and manage versions.

### Step 5: Update Your Application

-   To update your app, make changes locally, rebuild your React app, and then redeploy using the `gcloud app deploy` command.

## MOCK API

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
