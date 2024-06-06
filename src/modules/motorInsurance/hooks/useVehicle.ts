import { useState } from 'react'
import { useQuery } from 'react-query'
import { authAxios, getApiUrl } from 'src/http'

export const useVehicle = () => {
    const [makeVehicleList, setMakeVehicleList] = useState([])
    const getMakeMasterData = useQuery(
        ['getMakeMaster'],
        () =>
            authAxios.post(getApiUrl('getMakeMaster'), {
                vehicletypeid: 1,
                vehiclesubtypeid: 1,
            }),
        {
            onSuccess: (res) => {
                setMakeVehicleList(res.data.response)
            },
        }
    )

    return {
        getMakeMasterData,
        makeVehicleList,
    }
}
