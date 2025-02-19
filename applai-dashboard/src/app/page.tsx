import {allUsers} from "@lib/drizzle/client";

export default function Home() {
    console.log(allUsers)
    return (<h1 className="text-3xl font-bold underline">ApplAI</h1>)
}