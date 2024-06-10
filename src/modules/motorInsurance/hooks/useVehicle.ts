import { useState } from 'react'
import { useQuery } from 'react-query'
import { useSearchParams } from 'react-router-dom'
import { authAxios, getApiUrl } from 'src/http'
import { Nullable } from 'src/utilities'

interface IMakeVehicleList {
    displayTop: Nullable<boolean>
    make: string
}

interface IVehicleMasterList {
    id: number
    vehicleid: number
    vehicletypeid: number
    vehiclesubtypeid: number
    make: string
    modal: string
    variant: string | null
    noofwheels: number | null
    cubiccapacity: number
    fueltype: string
    fuelcapacity: number | null
    seatingcapacity: number
    carryingcapacity: number
    bodytype: string | null
    vehiclebodytypedesc: string | null
    sizetype: string | null
    vehiclemode: string | null
    segmentdescription: string
    displaytop: string | null
    topmodal: string | null
    makemodelvariant: string
    agematch: number
    grossvehicleweight: number | null
    createdby: string | null
    createdon: string | null
    updatedby: string | null
    updatedon: string | null
    isdeleted: boolean
    dateadded: string
    description: string | null
    status: number
}

interface IRTOMaster {
    rtoid: number
    rtoname: string
    rtocode: string
    rtozone: string
    statecode: string
    createdby: string | null
    createdon: string | null
    updatedby: string | null
    updatedon: string | null
    isdeleted: boolean
}

export const useVehicle = () => {
    const [makeVehicleList, setMakeVehicleList] =
        useState<Nullable<IMakeVehicleList[]>>(null)

    const [vehicleMasterList, setVehicleMasterList] =
        useState<Nullable<IVehicleMasterList[]>>(null)

    const [rtoMasterList, setRtoMasterList] =
        useState<Nullable<IRTOMaster[]>>(null)
    const [searchParams] = useSearchParams()

    const [productMasterList, setProductMasterList] = useState(null)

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
            enabled: !makeVehicleList,
        }
    )

    const getVehicleMasterData = useQuery(
        ['getVehicleMaster'],
        () =>
            authAxios.post(getApiUrl('getVehicleMaster'), {
                vehicletypeid: 1,
                vehiclesubtypeid: 1,
                make: searchParams.get('make') ?? '',
            }),
        {
            onSuccess: (res) => {
                setVehicleMasterList(res.data.response)
            },
        }
    )

    const getRTOMasterFilters = useQuery(
        ['getRTOMaster'],
        () =>
            authAxios.get(
                getApiUrl('getRTOMaster', {
                    searchText: 'NA',
                })
            ),
        {
            onSuccess: (res) => {
                setRtoMasterList(res.data.response)
            },
        }
    )

    const getProductMaster = useQuery(
        ['getProductMaster'],
        () =>
            authAxios.get(
                getApiUrl('getProductMaster', {
                    vehicleTypeId: '1',
                })
            ),
        {
            onSuccess: (res) => {
                setProductMasterList(res.data.response)
            },
        }
    )
    return {
        makeVehicleList,
        vehicleMasterList,
        rtoMasterList,
        productMasterList,
    }
}
