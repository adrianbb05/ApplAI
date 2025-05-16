import {useEffect, useMemo, useState} from "react"
import {filterSampleList} from "@services/filterService";
import {sortSampleList} from "@services/sortService";
import {SampleResponse} from "@/app/(dashboard)/settings/samples/components/SamplesGrid";
import { SortOrder } from "@/components/SeachSortBar"
import {deleteSampleById, getSamples} from "@services/sampleService";
import {toast} from "sonner";

export function useSamplesList() {
    const [loading, setLoading] = useState(true)
    const [samples, setSamples] = useState<SampleResponse[]>([])
    const [searchTerm, setSearchTerm] = useState("")
    const [sortOrder, setSortOrder] = useState<SortOrder>("title-asc")

    useEffect(() => {
        fetchSamples()
    }, [])

    const filteredAndSortedSamples = useMemo(() => {
        let filteredSamples = filterSampleList(samples, searchTerm)
        return sortSampleList(sortOrder, filteredSamples)
    }, [samples, searchTerm, sortOrder])
    
    const fetchSamples = async () => {
        setLoading(true)
        const data = await getSamples()
        setSamples(data)
        setLoading(false)
    }

    const deleteSample = (sampleId: number) => {
        if (!sampleId) {
            return
        }
        deleteSampleById(sampleId)
            .then((res) => {
                if (res.success) {
                    toast.success(res.message)
                } else {
                    toast.error(res.message)
                }
            })
            .catch(() => toast.error("Error deleting sample"))
            .finally(() => {
                fetchSamples()
            })
    }

    return {
        loading,
        filteredAndSortedSamples,
        searchTerm,
        setSearchTerm,
        sortOrder,
        setSortOrder,
        fetchSamples,
        deleteSample
    }
}