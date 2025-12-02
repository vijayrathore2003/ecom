import { useEffect, useState } from "react"

function useFetch(url: string) {
    const [data, setData] = useState<null | object>(null);
    const [error, setError] = useState<null | string>(null);
    const [loading, setLoading] = useState<boolean>(false);

    useEffect(() => {
        fetchData()

        async function fetchData() {
            setLoading(true);
            try {
                const res = await fetch(url);
                const resData = await res.json();
                if (!res.ok) {
                    setError(resData?.message || "Something went wrong");
                    setData(null);
                } else {
                    setData(resData);
                    setError(null);
                }
            } catch (error) {
                setError("Something went wrong");
                setData(null);
            }
            setLoading(false)
        }
    }, [url])

    return { data, error, loading };
}

export default useFetch