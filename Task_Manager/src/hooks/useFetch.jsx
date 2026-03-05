import { useState, useEffect } from "react";

function useFetch(url) {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetch(url)
      .then(res => res.json())
      .then(data => {

        const tasks = data.slice(0, 10).map(item => ({
          id: item.id,
          title: item.title,
          description: "Sample description",
          status: item.completed ? "completed" : "pending",
          priority: "medium"
        }));

        setData(tasks);
        setLoading(false);

      });

  }, [url]);

  return { data, loading };
}

export default useFetch;