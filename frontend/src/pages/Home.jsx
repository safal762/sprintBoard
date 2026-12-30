import React from 'react'
import { useAuth } from "@clerk/react";
export function Home() {
  function TestToken() {
    const { getToken } = useAuth();

    const showToken = async () => {
        const token = await getToken();
        console.log(token);
    };
  return (
    <div>
      <button onClick={showToken}>Get Token</button>
    </div>
  )
}

}