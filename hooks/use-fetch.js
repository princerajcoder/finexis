import { useState } from "react";
import { toast } from "sonner";

const useFetch = (cb) => {
  const [data, setData] = useState(null);       // ✅ null not undefined
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fn = async (...args) => {
    setLoading(true);
    setError(null);                              // ✅ only once

    let isMounted = true;                        // ✅ unmount guard

    try {
      const response = await cb(...args);
      if (isMounted) setData(response);
    } catch (err) {
      if (isMounted) {
        setError(err);
        toast.error(err?.message || "Something went wrong"); // ✅ safe fallback
      }
    } finally {
      if (isMounted) setLoading(false);
    }

    return () => {
      isMounted = false;                         // ✅ cleanup on unmount
    };
  };

  return { data, loading, error, fn, setData };
};

export default useFetch;