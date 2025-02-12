import { GET as getHello } from "./api/hello/route";
import { GET as getUser } from "./api/user/route";

export default async function Home() {
  const [helloResponse, userResponse] = await Promise.all([
    getHello(),
    getUser()
  ]);

  const [helloData, userData] = await Promise.all([
    helloResponse.json(),
    userResponse.json()
  ]);

  return (
    <div>
      <h1 className="text-3xl font-bold underline">ApplAI</h1>
      <p className="mt-4">{helloData.message}</p>
      <p className="mt-2">User: {userData.user}</p>
    </div>
  );
}
