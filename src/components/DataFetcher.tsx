import { useEffect, useState } from 'react';
import { type Result } from './DataFetcher.types';

function DataFetcher() {

  const [data, setData] = useState<[Result]>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<unknown>();

  const fetchData = async () => {
    try {
      const response = await fetch('https://randomuser.me/api/?page=3&results=10'); // Replace with your API endpoint
      if (!response.ok) {
        throw new Error('Network response was not ok.');
      }
      const data = await response.json();
      setData(data.results);
      setLoading(false);
    } catch (error) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      
      {loading && <p>Loading...</p>}
      {error && <p>Not response apiData!</p>}

      {!loading && !error && (
        <ul>
          {data?.map((item) => (
            <li key={item.login.uuid}>
              <strong>
                {item.name.first} {item.name.last}
              </strong>
              <br />
              <small>{item.email}</small>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

export default DataFetcher
